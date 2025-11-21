import React, { useState } from "react";

export default function EnglishCourseWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);

  const programs = [
    {
      id: 1,
      title: "General English",
      level: "Beginner - Advanced",
      duration: "3 Bulan",
      price: "Rp 2.500.000",
      features: [
        "16 Pertemuan",
        "Materi Lengkap",
        "Sertifikat",
        "Speaking Club",
      ],
    },
    {
      id: 2,
      title: "Business English",
      level: "Intermediate - Advanced",
      duration: "4 Bulan",
      price: "Rp 3.500.000",
      features: [
        "20 Pertemuan",
        "Case Study",
        "Sertifikat",
        "Networking Event",
      ],
    },
    {
      id: 3,
      title: "IELTS Preparation",
      level: "Intermediate - Advanced",
      duration: "2 Bulan",
      price: "Rp 4.000.000",
      features: [
        "24 Pertemuan",
        "Mock Test",
        "Score Guarantee",
        "Study Materials",
      ],
    },
  ];

  const testimonials = [
    {
      name: "Rina Santoso",
      role: "Marketing Manager",
      rating: 5,
      text: "Kursus di sini benar-benar mengubah karir saya. Sekarang saya lebih percaya diri saat presentasi dengan klien internasional.",
    },
    {
      name: "Budi Wijaya",
      role: "Mahasiswa",
      rating: 5,
      text: "Pengajarnya sangat kompeten dan metode belajarnya menyenangkan. Saya berhasil mendapat skor IELTS 7.5!",
    },
    {
      name: "Diana Putri",
      role: "Entrepreneur",
      rating: 5,
      text: "Fleksibilitas jadwal dan materi yang aplikatif sangat membantu saya yang memiliki jadwal padat.",
    },
  ];

  const features = [
    {
      icon: "👥",
      title: "Kelas Kecil",
      desc: "Maksimal 8 siswa per kelas untuk pembelajaran optimal",
    },
    {
      icon: "🌍",
      title: "Native Teachers",
      desc: "Pengajar berpengalaman dan bersertifikat internasional",
    },
    {
      icon: "🎧",
      title: "Online & Offline",
      desc: "Fleksibilitas belajar sesuai kebutuhan Anda",
    },
    {
      icon: "💬",
      title: "Speaking Practice",
      desc: "Latihan speaking intensif setiap pertemuan",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">📚</span>
              <span className="text-2xl font-bold text-gray-800">
                EnglishPro
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a
                href="#home"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Beranda
              </a>
              <a
                href="#programs"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Program
              </a>
              <a
                href="#features"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Keunggulan
              </a>
              <a
                href="#testimonials"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Testimoni
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Kontak
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 text-2xl"
            >
              {isMenuOpen ? "✕" : "☰"}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <a
                href="#home"
                className="block py-2 text-gray-700 hover:text-blue-600"
              >
                Beranda
              </a>
              <a
                href="#programs"
                className="block py-2 text-gray-700 hover:text-blue-600"
              >
                Program
              </a>
              <a
                href="#features"
                className="block py-2 text-gray-700 hover:text-blue-600"
              >
                Keunggulan
              </a>
              <a
                href="#testimonials"
                className="block py-2 text-gray-700 hover:text-blue-600"
              >
                Testimoni
              </a>
              <a
                href="#contact"
                className="block py-2 text-gray-700 hover:text-blue-600"
              >
                Kontak
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Kuasai Bahasa Inggris dengan
                <span className="text-blue-600"> Percaya Diri</span>
              </h1>
              <p className="text-xl text-gray-600">
                Bergabunglah dengan ribuan siswa yang telah sukses meningkatkan
                kemampuan bahasa Inggris mereka bersama kami.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105 shadow-lg">
                  Daftar Sekarang
                </button>
                <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition">
                  Konsultasi Gratis
                </button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-blue-600">5000+</div>
                  <div className="text-gray-600">Siswa Aktif</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">98%</div>
                  <div className="text-gray-600">Kepuasan</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">15+</div>
                  <div className="text-gray-600">Tahun Berdiri</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition duration-500">
                <div className="bg-white rounded-2xl p-6 transform -rotate-3">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                    alt="Students learning"
                    className="rounded-lg w-full h-64 object-cover"
                  />
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white"
                        ></div>
                      ))}
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-400 text-xl">⭐</span>
                      <span className="font-bold">4.9/5.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-xl text-gray-600">
              Pengalaman belajar terbaik dengan berbagai keunggulan
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Program Kursus
            </h2>
            <p className="text-xl text-gray-600">
              Pilih program yang sesuai dengan kebutuhan Anda
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div
                key={program.id}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                  <p className="opacity-90">{program.level}</p>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">🕐</span>
                      <span className="text-gray-600">{program.duration}</span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">
                      {program.price}
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <span className="text-green-500 text-xl">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setSelectedProgram(program)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    Pilih Program
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Kata Mereka
            </h2>
            <p className="text-xl text-gray-600">
              Pengalaman nyata dari siswa kami
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-bold text-gray-800">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="contact"
        className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Siap Memulai Perjalanan Anda?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Dapatkan konsultasi gratis dan temukan program yang tepat untuk Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <input
              type="email"
              placeholder="Masukkan email Anda"
              className="px-6 py-4 rounded-lg w-full sm:w-96 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition whitespace-nowrap">
              Hubungi Kami
            </button>
          </div>
          <div className="mt-8 flex justify-center space-x-8">
            <div>
              <div className="font-bold text-lg">📞 Telepon</div>
              <div className="opacity-90">+62 21 1234 5678</div>
            </div>
            <div>
              <div className="font-bold text-lg">📧 Email</div>
              <div className="opacity-90">info@englishpro.com</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="text-3xl">📚</span>
            <span className="text-2xl font-bold">EnglishPro</span>
          </div>
          <p className="text-gray-400 mb-4">
            Kursus Bahasa Inggris Terpercaya Sejak 2010
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 EnglishPro. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Selected Program Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold mb-4">Program Dipilih</h3>
            <p className="text-gray-600 mb-4">
              Anda telah memilih program{" "}
              <span className="font-bold text-blue-600">
                {selectedProgram.title}
              </span>
            </p>
            <p className="text-gray-600 mb-6">
              Tim kami akan segera menghubungi Anda untuk informasi lebih
              lanjut.
            </p>
            <button
              onClick={() => setSelectedProgram(null)}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
