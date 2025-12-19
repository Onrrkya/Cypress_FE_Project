# InsiderOne FE Test Automation 

InsiderOne web sitesinin frontend fonksiyonlarının Cypress kullanılarak test edilmesi amacıyla oluşturulmuş kapsamlı bir FE otomasyon test projesidir.  

---

## Özellikler

- Cypress 13.x kullanılarak geliştirilmiştir.
- Page Object Model (POM) tasarım deseni uygulanmıştır.
- Reusable Methods yapısı ile okunabilir ve sürdürülebilir testler yazılmıştır.
- Mochawesome entegrasyonu ile detaylı HTML ve JSON raporlar üretilir.
- Hatalı testlerde otomatik screenshot kaydı alınır.
- Gerçek kullanıcı etkileşimlerini simüle etmek için aşağıdaki Cypress eklentileri kullanılmıştır:
  - cypress-real-events
  - cypress-xpath
  - cypress-plugin-tab

---

## Test Edilen Senaryolar

Bu projede aşağıdaki ödev kapsamındaki senaryolar otomasyon altına alınmıştır.

### 1. InsiderOne Home Page
- Home page’in başarıyla açıldığı doğrulanır
- Header, main content ve footer bloklarının yüklendiği kontrol edilir
- Cookie bilgilendirme barı kabul edilir
- Ana başlık (hero title) görünürlüğü doğrulanır

### 2. QA Careers Page – Job Listing
- QA Careers sayfası açılır
- “See all QA jobs” butonuna tıklanır
- “Browse Open Positions” sayfasının açıldığı doğrulanır
- Location ve Department filtreleri uygulanır
- İş listesinin dolu olduğu kontrol edilir

### 3. QA Job Filters Validation
- Filtreleme sonrası listelenen işlerin:
  - Position bilgisinin “Quality Assurance” içerdiği
  - Department bilgisinin “Quality Assurance” olduğu
  - Location bilgisinin “Istanbul, Turkiye” olduğu
  doğrulanır

### 4. View Role – Job Application Redirect
- “View Role” butonuna tıklanır
- Yeni sekmede açılması gereken link aynı sekmede açtırılır
- Kullanıcının Lever Job Application sayfasına yönlendirildiği doğrulanır

---

## Kurulum

### Gereksinimler
- Node.js 14+
- JavaScript
- npm
- cypress

### Kurulum Adımları

```bash
git clone <repository-url>
cd InsiderOne_FE_Automation
npm install

## Koşum Komutları
 - npx cypress open -> Bir runner ayağa kaldırılır ve görsel olarak koşum izlenebilir.

 - npm run report:clean; npm run cy:parallel-test; npm run report:merge && npm run report:build  -> Headless olarak koşum gerçekleşir ve koşum bittikten sonra html rapor oluşturulur.

## Proje Yapisi

InsiderOne_FE_Automation/
├── cypress/
│   ├── downloads/               # Testler sırasında indirilen dosyalar
│   ├── e2e/
│   │   └── Phase1.cy.js         # FE test senaryoları
│   ├── fixtures/
│   │   └── e2eLocators.js       # Sayfa bazlı locator tanımları
│   ├── pages/
│   │   └── Methods.js           # Reusable Cypress helper methodları
│   ├── screenshots/             # Hata anında alınan ekran görüntüleri
│   ├── support/
│   │   ├── commands.js          # Özel Cypress komutları
│   │   └── e2e.js               # Global test ayarları
│   └── videos/                  # Test çalıştırma video kayıtları
├── report/
│   ├── json/                    # Mochawesome JSON çıktıları
│   ├── index.html               # HTML rapor
│   └── mochawesome.json         # Merge edilmiş JSON
├── cypress.config.js            # Cypress konfigürasyonu
├── package.json                 # Proje bağımlılıkları ve scriptler
├── package-lock.json
└── README.md

