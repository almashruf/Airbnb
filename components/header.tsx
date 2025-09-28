"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, User, Globe, Search } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { EnhancedSearch } from "./enhanced-search";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const languages = [
    { code: "en-US", name: "English", region: "United States" },
    { code: "az", name: "Azərbaycan dili", region: "Azərbaycan" },
    { code: "id", name: "Bahasa Indonesia", region: "Indonesia" },
    { code: "bs", name: "Bosanski", region: "Bosna i Hercegovina" },
    { code: "ca", name: "Català", region: "Espanya" },
    { code: "cs", name: "Čeština", region: "Česká republika" },
    { code: "me", name: "Crnogorski", region: "Crna Gora" },
    { code: "da", name: "Dansk", region: "Danmark" },
    { code: "de-DE", name: "Deutsch", region: "Deutschland" },
    { code: "de-AT", name: "Deutsch", region: "Österreich" },
    { code: "et", name: "Eesti", region: "Eesti" },
    { code: "en-AU", name: "English", region: "Australia" },
    { code: "en-CA", name: "English", region: "Canada" },
    { code: "en-GY", name: "English", region: "Guyana" },
    { code: "en-IN", name: "English", region: "India" },
    { code: "en-IE", name: "English", region: "Ireland" },
    { code: "en-NZ", name: "English", region: "New Zealand" },
    { code: "en-SG", name: "English", region: "Singapore" },
    { code: "en-AE", name: "English", region: "United Arab Emirates" },
    { code: "en-GB", name: "English", region: "United Kingdom" },
    { code: "es-AR", name: "Español", region: "Argentina" },
    { code: "es-BZ", name: "Español", region: "Belice" },
    { code: "es-BO", name: "Español", region: "Bolivia" },
    { code: "es-CL", name: "Español", region: "Chile" },
    { code: "es-CO", name: "Español", region: "Colombia" },
    { code: "es-CR", name: "Español", region: "Costa Rica" },
    { code: "es-EC", name: "Español", region: "Ecuador" },
    { code: "es-SV", name: "Español", region: "El Salvador" },
  ];

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 w-full"
        initial={{ y: 0 }}
        animate={{
          backgroundColor: isScrolled
            ? "rgba(255, 255, 255, 1)"
            : "rgba(255, 255, 255, 0)",
          boxShadow: isScrolled
            ? "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
            : "0 0 0 0 rgba(0, 0, 0, 0)",
          paddingTop: isScrolled ? "8px" : "16px",
          paddingBottom: isScrolled ? "8px" : "16px",
        }}
        transition={{
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1],
        }}
      >
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-left justify-between h-16">
            <Link href="/" className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="flex items-center"
              >
                <Image
                  src="/airbnb-logo.png"
                  alt="Airbnb"
                  width={152}
                  height={152}
                />
              </motion.div>
            </Link>

            <AnimatePresence mode="wait">
              {!isScrolled ? (
                <motion.div
                  key="desktop-nav"
                  className="hidden lg:flex items-center space-x-8"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                >
                  <motion.button
                    className="text-gray-900 hover:text-gray-600 font-medium border-b-2 border-gray-900 pb-4 flex items-center mt-4"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Image
                      src="/house-icon.webp"
                      alt="Homes"
                      width={80}
                      height={80}
                      className="w-12 h-12 mr-2"
                    />
                    Homes
                  </motion.button>
                  <motion.button
                    className="text-gray-500 hover:text-gray-900 font-medium pb-4 flex items-center mt-4"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Image
                      src="/hot-air-balloon.webp"
                      alt="Experiences"
                      width={20}
                      height={20}
                      className="w-10 h-10 mr-2"
                    />
                    Experiences
                    <span className="ml-2 px-2 py-1 bg-[#FF385C] text-white text-xs font-bold rounded-full">
                      NEW
                    </span>
                  </motion.button>
                  <motion.button
                    className="text-gray-500 hover:text-gray-900 font-medium pb-4 flex items-center mt-4"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Image
                      src="/service-bell.png"
                      alt="Services"
                      width={20}
                      height={20}
                      className="w-10 h-10 mr-2 mb-3"
                    />
                    Services
                    <span className="ml-2 px-2 py-1 bg-[#FF385C] text-white text-xs font-bold rounded-full">
                      NEW
                    </span>
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  key="compact-search"
                  className="hidden lg:flex items-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                >
                  <motion.button
                    onClick={() => setIsSearchExpanded(true)}
                    className="flex items-center bg-white border border-gray-300 rounded-full px-6 py-2 shadow-sm"
                    whileHover={{
                      scale: 1.02,
                      boxShadow:
                        "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-sm font-medium mr-2">Anywhere</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm font-medium mx-2">Anytime</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-500 mx-2">
                      Add guests
                    </span>
                    <motion.div
                      className="ml-2 bg-[#FF385C] rounded-full p-2"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Search className="w-3 h-3 text-white" />
                    </motion.div>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* User Menu */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  variant="ghost"
                  className="hidden sm:flex text-sm font-medium hover:bg-gray-100 rounded-full px-4 py-2"
                >
                  Become a host
                </Button>
              </motion.div>

              <Dialog
                open={isLanguageModalOpen}
                onOpenChange={setIsLanguageModalOpen}
              >
                <DialogTrigger asChild>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="hidden sm:flex hover:bg-gray-100 rounded-full"
                    >
                      <Globe className="h-4 w-4" />
                    </Button>
                  </motion.div>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden p-0">
                  <div className="p-6">
                    <Tabs defaultValue="language" className="w-full">
                      <TabsList className="grid w-full grid-cols-2 mb-6">
                        <TabsTrigger value="language">
                          Language and region
                        </TabsTrigger>
                        <TabsTrigger value="currency">Currency</TabsTrigger>
                      </TabsList>

                      <TabsContent value="language" className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <h3 className="font-medium">Translation</h3>
                            <p className="text-sm text-gray-600">
                              Automatically translate descriptions and reviews
                              to English.
                            </p>
                          </div>
                          <Switch />
                        </div>

                        <div>
                          <h3 className="text-lg font-medium mb-4">
                            Choose a language and region
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-96 overflow-y-auto">
                            {languages.map((lang) => (
                              <button
                                key={lang.code}
                                className="text-left p-3 hover:bg-gray-50 rounded-lg transition-colors"
                                onClick={() => setIsLanguageModalOpen(false)}
                              >
                                <div className="font-medium">{lang.name}</div>
                                <div className="text-sm text-gray-600">
                                  {lang.region}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="currency">
                        <div className="text-center py-8">
                          <p className="text-gray-600">
                            Currency options would be displayed here
                          </p>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                </DialogContent>
              </Dialog>

              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button
                    variant="outline"
                    className="flex items-center space-x-2 rounded-full px-2 sm:px-3 py-2 border-gray-300 hover:shadow-md transition-shadow bg-white"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  >
                    <Menu className="h-4 w-4" />
                    <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center">
                      <User className="h-3 w-3 text-white" />
                    </div>
                  </Button>
                </motion.div>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50"
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <div className="px-4 py-2">
                        <motion.button
                          className="w-full text-left py-2 text-sm hover:bg-gray-50 rounded-lg px-2 flex items-center"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          <span className="mr-3">❓</span>
                          Help Center
                        </motion.button>
                      </div>

                      <div className="px-4 py-2 border-t border-gray-100">
                        <motion.button
                          className="w-full text-left py-3 text-sm hover:bg-gray-50 rounded-lg px-2 flex items-center justify-between"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="flex items-center">
                            <span className="mr-3">🏠</span>
                            <div>
                              <div className="font-medium">Become a host</div>
                              <div className="text-xs text-gray-500">
                                It's easy to start hosting and earn extra
                                income.
                              </div>
                            </div>
                          </div>
                          <div className="text-2xl">👤</div>
                        </motion.button>

                        <motion.button
                          className="w-full text-left py-2 text-sm hover:bg-gray-50 rounded-lg px-2"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          Refer a Host
                        </motion.button>

                        <motion.button
                          className="w-full text-left py-2 text-sm hover:bg-gray-50 rounded-lg px-2"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          Find a co-host
                        </motion.button>

                        <motion.button
                          className="w-full text-left py-2 text-sm hover:bg-gray-50 rounded-lg px-2"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          Gift cards
                        </motion.button>
                      </div>

                      <div className="px-4 py-2 border-t border-gray-100">
                        <motion.button
                          className="w-full text-left py-2 text-sm hover:bg-gray-50 rounded-lg px-2"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          Log in or sign up
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {isUserMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsUserMenuOpen(false)}
        />
      )}

      <Dialog open={isSearchExpanded} onOpenChange={setIsSearchExpanded}>
        <DialogContent className="max-w-4xl p-0 bg-white">
          <motion.div
            className="p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="flex items-center justify-center mb-6">
              <div className="flex space-x-8">
                <motion.button
                  className="text-gray-900 font-medium border-b-2 border-gray-900 -pb-6 flex items-center "
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <Image
                    src="/house-icon.webp"
                    alt="Homes"
                    width={20}
                    height={20}
                    className="w-5 h-5 mr-2"
                  />
                  Homes
                </motion.button>
                <motion.button
                  className="text-gray-500 hover:text-gray-900 font-medium pb-2 flex items-center"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <Image
                    src="/hot-air-balloon.webp"
                    alt="Experiences"
                    width={20}
                    height={20}
                    className="w-5 h-5 mr-2"
                  />
                  Experiences
                  <span className="ml-2 px-2 py-1 bg-[#FF385C] text-white text-xs font-bold rounded-full">
                    NEW
                  </span>
                </motion.button>
                <motion.button
                  className="text-gray-500 hover:text-gray-900 font-medium pb-2 flex items-center"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <Image
                    src="/service-bell.png"
                    alt="Services"
                    width={20}
                    height={20}
                    className="w-5 h-5 mr-2"
                  />
                  Services
                  <span className="ml-2 px-2 py-1 bg-[#FF385C] text-white text-xs font-bold rounded-full">
                    NEW
                  </span>
                </motion.button>
              </div>
            </div>

            <EnhancedSearch />
          </motion.div>
        </DialogContent>
      </Dialog>
    </>
  );
}
