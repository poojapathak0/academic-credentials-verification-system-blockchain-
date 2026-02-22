// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title AcademicCredential
 * @dev Blockcerts-inspired NFT contract for academic credentials
 */
contract AcademicCredential is ERC721, ERC721URIStorage, AccessControl {
    bytes32 public constant UNIVERSITY_ROLE = keccak256("UNIVERSITY_ROLE");
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    
    uint256 private _tokenIdCounter;

    struct CredentialData {
        string studentName;
        string degree;
        string major;
        uint256 issueDate;
        uint256 graduationDate;
        string ipfsHash;
        address universityIssuer;
        bool revoked;
    }

    struct UniversityInfo {
        string name;
        string nameNepali;
        string logoUrl;
        string registrationNumber;
        string location;
        bool isVerified;
        uint256 registeredDate;
        uint256 totalCredentialsIssued;
    }

    struct AnalyticsData {
        uint256 totalIssuances;
        uint256 totalVerifications;
        uint256 totalRevocations;
        uint256 lastUpdated;
    }

    mapping(uint256 => CredentialData) public credentials;
    mapping(address => UniversityInfo) public universities;
    mapping(address => uint256[]) public studentCredentials;
    mapping(string => bool) public usedIPFSHashes;
    mapping(address => AnalyticsData) public universityAnalytics;
    mapping(uint256 => uint256) public credentialVerificationCount;

    event CredentialIssued(uint256 indexed tokenId, address indexed student, address indexed university, string ipfsHash);
    event CredentialRevoked(uint256 indexed tokenId, address indexed revokedBy, uint256 revokeDate);
    event UniversityRegistered(address indexed university, string name, uint256 registeredDate);
    event BatchMintStarted(address indexed university, uint256 batchSize);
    event BatchMintCompleted(address indexed university, uint256 startTokenId, uint256 endTokenId);
    event CredentialVerified(uint256 indexed tokenId, address indexed verifier, uint256 timestamp);
    event UniversityUpdated(address indexed university, string name, uint256 updateDate);

    constructor() ERC721("AcademicCredential", "ACADCRED") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ADMIN_ROLE, msg.sender);
    }

    function registerUniversity(
        address universityAddress,
        string memory name,
        string memory nameNepali,
        string memory logoUrl,
        string memory registrationNumber,
        string memory location
    ) public onlyRole(ADMIN_ROLE) {
        require(!hasRole(UNIVERSITY_ROLE, universityAddress), "University already registered");
        _grantRole(UNIVERSITY_ROLE, universityAddress);
        
        universities[universityAddress] = UniversityInfo({
            name: name,
            nameNepali: nameNepali,
            logoUrl: logoUrl,
            registrationNumber: registrationNumber,
            location: location,
            isVerified: true,
            registeredDate: block.timestamp,
            totalCredentialsIssued: 0
        });

        universityAnalytics[universityAddress] = AnalyticsData({
            totalIssuances: 0,
            totalVerifications: 0,
            totalRevocations: 0,
            lastUpdated: block.timestamp
        });

        emit UniversityRegistered(universityAddress, name, block.timestamp);
    }

    function updateUniversityInfo(
        address universityAddress,
        string memory name,
        string memory nameNepali,
        string memory logoUrl,
        string memory location
    ) public onlyRole(ADMIN_ROLE) {
        require(hasRole(UNIVERSITY_ROLE, universityAddress), "University not registered");
        UniversityInfo storage uni = universities[universityAddress];
        uni.name = name;
        uni.nameNepali = nameNepali;
        uni.logoUrl = logoUrl;
        uni.location = location;
        emit UniversityUpdated(universityAddress, name, block.timestamp);
    }

    function issueCredential(
        address studentAddress,
        string memory studentName,
        string memory degree,
        string memory major,
        uint256 graduationDate,
        string memory ipfsHash
    ) public onlyRole(UNIVERSITY_ROLE) returns (uint256) {
        require(!usedIPFSHashes[ipfsHash], "IPFS hash already used");
        
        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;

        _safeMint(studentAddress, tokenId);
        _setTokenURI(tokenId, string(abi.encodePacked("ipfs://", ipfsHash)));

        credentials[tokenId] = CredentialData({
            studentName: studentName,
            degree: degree,
            major: major,
            issueDate: block.timestamp,
            graduationDate: graduationDate,
            ipfsHash: ipfsHash,
            universityIssuer: msg.sender,
            revoked: false
        });

        studentCredentials[studentAddress].push(tokenId);
        usedIPFSHashes[ipfsHash] = true;

        universities[msg.sender].totalCredentialsIssued++;
        universityAnalytics[msg.sender].totalIssuances++;
        universityAnalytics[msg.sender].lastUpdated = block.timestamp;

        emit CredentialIssued(tokenId, studentAddress, msg.sender, ipfsHash);
        return tokenId;
    }

    function batchIssueCredentials(
        address[] memory studentAddresses,
        string[] memory studentNames,
        string[] memory degrees,
        string[] memory majors,
        uint256[] memory graduationDates,
        string[] memory ipfsHashes
    ) public onlyRole(UNIVERSITY_ROLE) returns (uint256[] memory) {
        require(studentAddresses.length == studentNames.length && studentNames.length == ipfsHashes.length, "Lengths mismatch");

        uint256 batchSize = studentAddresses.length;
        uint256[] memory tokenIds = new uint256[](batchSize);
        uint256 startTokenId = _tokenIdCounter;

        emit BatchMintStarted(msg.sender, batchSize);
        for (uint256 i = 0; i < batchSize; i++) {
            tokenIds[i] = issueCredential(studentAddresses[i], studentNames[i], degrees[i], majors[i], graduationDates[i], ipfsHashes[i]);
        }
        emit BatchMintCompleted(msg.sender, startTokenId, _tokenIdCounter - 1);
        return tokenIds;
    }

    function revokeCredential(uint256 tokenId) public {
        require(_ownerOf(tokenId) != address(0), "Nonexistent token");
        require(msg.sender == credentials[tokenId].universityIssuer || hasRole(ADMIN_ROLE, msg.sender), "Not authorized");
        require(!credentials[tokenId].revoked, "Already revoked");

        credentials[tokenId].revoked = true;
        universityAnalytics[credentials[tokenId].universityIssuer].totalRevocations++;
        universityAnalytics[credentials[tokenId].universityIssuer].lastUpdated = block.timestamp;

        emit CredentialRevoked(tokenId, msg.sender, block.timestamp);
    }

    function verifyCredential(uint256 tokenId) public returns (bool, CredentialData memory) {
        require(_ownerOf(tokenId) != address(0), "Nonexistent token");
        credentialVerificationCount[tokenId]++;
        universityAnalytics[credentials[tokenId].universityIssuer].totalVerifications++;
        emit CredentialVerified(tokenId, msg.sender, block.timestamp);
        return (!credentials[tokenId].revoked, credentials[tokenId]);
    }

    function getStudentCredentials(address student) public view returns (uint256[] memory) {
        return studentCredentials[student];
    }

       // Required overrides for OpenZeppelin v5.0 compatibility
    
    // NOTE: _burn is no longer needed to be overridden for ERC721URIStorage in v5.0
    // If you need a burn function, you can add it, but you don't need to override it here.

    function tokenURI(uint256 tokenId) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId) public view override(ERC721, AccessControl, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
