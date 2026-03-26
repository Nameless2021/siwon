import React from 'react';
import './css/artikel.css';
import dogImage from './assets/anjingdeh.png';
const Artikel = () => {
  return (
    <main className="artikel-container">
      <div className="left-section">
        <h1>Temukan berbagai artikel edukatif tentang hewan, perawatan, dan kesehatannya.</h1>

        <div className="article-card">
          <img src={dogImage} alt="Artikel" />
          <div className="article-content">
            <h2>8 Cara Merawat Kucing agar Tubuhnya Sehat</h2>
            <p className="category">Tips-Tips merawat hewan (https://www.alodokter.com/8-cara-merawat-kucing-agar-tubuhnya-sehat)</p>
            <p className="excerpt">
              Artikel ini membahas langkah-langkah penting dalam merawat kucing, seperti pemberian makanan sehat, 
              menjaga kebersihan kotak pasir, serta vaksinasi dan perawatan bulu secara rutin agar kucing tetap 
              sehat dan aktif.
            </p>
          </div>
        </div>

        <div className="article-card">
          <img src={dogImage} alt="Artikel" />
          <div className="article-content">
            <h2>10 Cara Merawat Anjing Peliharaan agar Sehat dan Bahagia</h2>
            <p className="category">Tips-Tips merawat hewan (https://hellosehat.com/sehat/informasi-kesehatan/cara-merawat-anjing/)</p>
            <p className="excerpt">
              Membahas tentang kebutuhan nutrisi, rutinitas grooming, aktivitas fisik, serta vaksinasi dan 
              pemeriksaan kesehatan untuk menjaga kebugaran dan kesehatan anjing peliharaan.
            </p>
          </div>
        </div>

        <div className="article-card">
          <img src={dogImage} alt="Artikel" />
          <div className="article-content">
            <h2>Khusus Pemula, Ini Tips Merawat Hamster</h2>
            <p className="category">Tips-Tips merawat hewan (https://www.halodoc.com/artikel/khusus-pemula-ini-tips-merawat-hamster)</p>
            <p className="excerpt">
              Panduan lengkap bagi pemula dalam merawat hamster, mulai dari pemilihan kandang yang tepat, 
              pemberian pakan, hingga menjaga kebersihan dan kesehatan hamster agar tetap aktif dan sehat.
            </p>
          </div>
        </div>
      </div>

      <div className="right-section">
        <h3>Trending</h3>

        <div className="trending-card">
          <img src={dogImage} alt="Trending" />
          <div>
            <h4>7 Cara Menjinakkan Kucing agar Lebih Ramah dan Penurut</h4>
            <p className="category">(https://www.purina.co.id/artikel/kucing/perilaku/latihan/cara-menjinakkan)</p>
            <p>
              Artikel ini khusus membahas cara menjinakkan kucing yang galak atau pemalu. Ditekankan pentingnya
              memahami perilaku alami kucing dan memberikan perhatian yang tepat. Dengan pendekatan yang lembut
              dan penuh perhatian, kucing dapat menjadi lebih ramah dan penurut
            </p>
          </div>
        </div>

        <div className="trending-card">
          <img src={dogImage} alt="Trending" />
          <div>
            <h4>10 Cara Menjinakkan Anjing yang Galak dan Tidak Mau Nurut</h4>
            <p className="category">(https://hellosehat.com/sehat/informasi-kesehatan/cara-menjinakkan-anjing/)</p>
            <p>
              Artikel ini memberikan sepuluh cara untuk menjinakkan anjing yang galak, termasuk memahami
              jenis dan karakteristik anjing, memberikan pelatihan sejak usia dini, serta menggunakan 
              pendekatan yang konsisten dan penuh kasih sayang. Menghindari kekerasan dan hukuman fisik
              sangat ditekankan dalam proses ini.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Artikel; 
