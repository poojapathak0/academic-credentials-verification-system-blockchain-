'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { GraduationCap, Building2, Shield, ArrowRight, CheckCircle, Zap, Lock } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Zap,
      title: 'Instant Verification',
      description: 'Verify credentials in seconds with blockchain technology',
    },
    {
      icon: Lock,
      title: 'Secure & Immutable',
      description: 'Credentials stored permanently on Polygon blockchain',
    },
    {
      icon: CheckCircle,
      title: 'Blockcerts Standard',
      description: 'Industry-standard credential format for interoperability',
    },
  ];

  const roles = [
    {
      title: 'Students',
      description: 'View your NFT diplomas, generate QR codes, and share credentials instantly',
      icon: GraduationCap,
      href: '/student',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Universities',
      description: 'Issue credentials in bulk with CSV upload and manage all issued diplomas',
      icon: Building2,
      href: '/university',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Employers',
      description: 'Verify credentials instantly by scanning QR codes or checking wallet addresses',
      icon: Shield,
      href: '/verify',
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl flex items-center justify-center animate-float">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Academic Credentials
              <br />
              <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                On Blockchain
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
              Issue, manage, and verify academic credentials as NFTs on Polygon.
              Built with the Blockcerts standard for trust and interoperability.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/university"
                className="glass rounded-full px-8 py-4 text-white font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/verify"
                className="glass-dark rounded-full px-8 py-4 text-white font-semibold hover:bg-white/20 transition-all duration-300"
              >
                Verify Credential
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating elements decoration */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Why Choose AcadChain?
            </h2>
            <p className="text-xl text-white/70">
              Modern technology for academic credential management
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="glass rounded-2xl p-8 card-hover"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-white/70">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Choose Your Role
            </h2>
            <p className="text-xl text-white/70">
              Access the portal that matches your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {roles.map((role, index) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Link
                  href={role.href}
                  className="block glass rounded-3xl p-8 card-hover group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${role.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <role.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {role.title}
                  </h3>
                  <p className="text-white/70 mb-6">
                    {role.description}
                  </p>
                  <div className="flex items-center gap-2 text-primary-400 font-semibold group-hover:gap-4 transition-all duration-300">
                    Access Portal
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Connect your wallet and start managing academic credentials on the blockchain
            </p>
            <Link
              href="/university"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full px-8 py-4 text-white font-semibold hover:scale-105 transition-transform duration-300"
            >
              Launch App
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
