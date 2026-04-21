# Çalışan Yönetim Uygulaması

React ve Redux Toolkit kullanılarak geliştirilmiş modern çalışan yönetim uygulamasıdır.
Bu proje; state yönetimi, component mimarisi, form kontrolü, listeleme mantığı ve performans optimizasyonu gibi modern frontend geliştirme yaklaşımlarını göstermek amacıyla hazırlandı.

Uygulama üzerinden çalışan ekleme, güncelleme, silme, arama ve sıralama işlemleri yapılabilir.

### ![Dark Mode Preview](./src/assets/images/employee.jpg)

---

# Bu Projeyi Neden Geliştirdim?

Bu projeyi yalnızca basit bir CRUD uygulaması geliştirmek için oluşturmadım.
Asıl amacım, gerçek projelerde kullanılan frontend mimarisini küçük ama anlamlı bir sistem üzerinde uygulamaktı.

Bu proje ile aşağıdaki alanlarda çalışma yaptım:

* React bileşen yapısı
* Redux Toolkit ile global state yönetimi
* Form yönetimi
* Liste filtreleme ve sıralama
* Tekrar kullanılabilir yapı kurma
* Modal yönetimi
* Performans odaklı arama sistemi
* Temiz ve okunabilir kod yazımı

---

# Neden React Kullandım?

React tercih etme sebebim component tabanlı mimari sunmasıdır.

Bu sayede arayüz küçük ve yönetilebilir parçalara ayrılabilir. Kod bakımı kolaylaşır ve tekrar eden yapıların önüne geçilir.

Projede arayüz iki ana bileşene ayrılmıştır:

* `BodyEmployee.jsx` → Listeleme, arama ve tablo alanı
* `FormEmployee.jsx` → Kayıt ekleme ve güncelleme formu

Bu yapı sayesinde daha düzenli bir proje mimarisi oluşturulmuştur.

---

# Neden Redux Toolkit Kullandım?

Uygulama içerisinde birden fazla ortak state bulunmaktadır:

* Çalışan listesi
* Arama kelimesi
* Sıralama seçeneği
* Modal açık / kapalı bilgisi
* Güncellenecek seçili çalışan verisi

Bu verileri her component içinde ayrı ayrı yönetmek yerine merkezi store yapısı kullanmak daha doğru bir yaklaşımdır.

Redux Toolkit tercih edilme nedenleri:

* Daha temiz reducer yapısı
* Daha az tekrar eden kod
* Kolay ölçeklenebilir mimari
* Merkezi veri yönetimi
* Daha kolay bakım süreci

---

# Arama Alanında Neden Debounce Kullandım?

Kullanıcı her tuşa bastığında Redux dispatch çalıştırmak performans açısından gereksizdir.

Örnek:

* a yazıldı → işlem
* ah yazıldı → işlem
* ahm yazıldı → işlem

Bu nedenle `500ms debounce` yapısı kullandım.

```js id="b4x8mn"
useEffect(() => {
   const timer = setTimeout(() => {
      dispatch(setSearchTerm(searchValue))
   }, 500)

   return () => clearTimeout(timer)
}, [searchValue])
```

## Sağladığı Avantajlar

* Gereksiz render azalır
* Store gereksiz güncellenmez
* Daha akıcı kullanıcı deneyimi oluşur

---

# Neden Tek Form ile Ekleme ve Güncelleme Yaptım?

Yeni kayıt ve güncelleme için iki ayrı form yazmadım.

Tek form kullandım:

```js id="x7r2km"
selectedEmployee ? update : add
```

## Sebebi

İki farklı form yazmak:

* Kod tekrarına neden olur
* Bakımı zorlaştırır
* Gereksiz dosya kalabalığı oluşturur

Tek form kullanımı daha profesyonel ve sürdürülebilir bir çözümdür.

---

# Neden Modal Yapısı Kullandım?

Yeni sayfaya yönlendirmek yerine modal tercih ettim.
Burada react-router-dom da kullanılarak sayfa yönlendirme yapılabilir.

## Sebebi

* Kullanıcı mevcut ekrandan ayrılmaz
* İşlem daha hızlı tamamlanır
* Liste ile form aynı akışta kalır
* Modern panel yapısına uygundur

---

# Filtreleme Neden Bu Şekilde Yapıldı?

Kullanıcının çalışanları birden fazla bilgiye göre bulabilmesi amaçlandı.

Filtrelenen alanlar:

* Ad Soyad
* E-posta
* Pozisyon

```js id="z6n9td"
employees.filter(emp =>
   emp.name.includes(term) ||
   emp.email.includes(term) ||
   emp.position.includes(term)
)
```

## Sebebi

Gerçek uygulamalarda kullanıcı yalnızca isim ile arama yapmaz.
Mail adresiyle veya görev bilgisiyle de kayıt arayabilir.

---

# Neden Maaş Sıralaması Ekledim?

Maaş alanı sayısal veridir ve analiz edilmeye uygundur.

```js id="y4j1qw"
a.salary - b.salary
b.salary - a.salary
```

## Kullanım Amacı

* En yüksek maaşı görmek
* En düşük maaşı görmek
* Veriyi karşılaştırmak
* Listeyi düzenlemek

---

# Neden Para Formatı Kullandım?

Ham sayı göstermek yerine maaşı para birimi olarak gösterdim.

```js id="m2v9po"
Intl.NumberFormat('tr-TR', {
   style: 'currency',
   currency: 'TRY'
})
```

## Örnek

```txt id="p8t6hk"
₺45.000
```

## Sebebi

Kullanıcı için daha okunabilir ve profesyonel görünür.

---



## Neden Böyle Ayrıldı?

* State dosyaları ayrı yerde
* Component dosyaları ayrı yerde
* Stil dosyaları ayrı yerde

Bu yapı büyüyen projelerde düzen sağlar.

---

# Kod Yazarken Nelere Dikkat Ettim?

Projeyi geliştirirken şu prensiplere odaklandım:

* Okunabilir kod yazımı
* Temiz component ayrımı
* Yeniden kullanılabilir yapı
* Merkezi state akışı
* Daha iyi kullanıcı deneyimi
* Temel performans iyileştirmeleri

---

# Kurulum

```
npm install
npm run dev
```

---

# Son Not

Bu proje yalnızca çalışan listeleme uygulaması değildir.
Kod içerisinde neden belirli teknolojilerin seçildiği, neden bazı yapıların tercih edildiği ve modern frontend geliştirme yaklaşımının nasıl uygulandığı gösterilmiştir.
