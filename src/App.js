import { useState, useEffect } from 'react'

// Kullanıcı her tıklamada sayıyı artırır ve bu sayı sekmenin başlığında (document.title) gösterilir.
// Görevler:
// 1. useEffect hook'u kullanarak, count değeri her değiştiğinde sekmenin başlığını (document.title) "Tıklama Sayısı: X" şeklinde güncelleyin.
// 2. Bileşen her render edildiğinde konsola "Rendering" yazılmaya devam etsin. Ancak yalnızca sayacın değiştiği durumlarda "Rendering Sonrası" mesajını görün.
// 3. Kullanıcı "count" değerini sıfırlamak için sıfırlama butonu ekleyin ( "Sıfırla" butonu).
// 4. Sekmenin başlığı ilk render sırasında varsayılan değer almalı ("Sayaç Uygulaması").

// Bonus:
// - Sekme başlığına, tıklama sayısına göre bir emoji ekleyin (0-10 için 😊, 11-20 için 😎, 20+ için 🎉).
// - Kullanıcı sayacı artırırken animasyonlu bir artış efekti ekleyin (sayının kısa süreyle büyümesi ve eski boyutuna dönmesi).
// - Sayaç belirli bir değere ulaştığında (örn. 50), bir uyarı gösterin ("50'ye ulaştınız") ve butonu devre dışı bırakın.

// Tailwind ile ilgili istekler:
// 1. Sayacın olduğu alan için daha belirgin bir tasarım ekleyin (örneğin renkli bir border veya gölge).
// 2. "Tıklama Sayısı" metninin rengini sayaç değeri arttıkça dinamik olarak değiştirin (örn. 0-10 için yeşil, 11-20 için sarı, 20+ için kırmızı).
// 3. Tıklama butonuna hover sırasında farklı bir animasyon ekleyin (örneğin butonun büyümesi veya arka plan renginin dalgalanması).
// 4. Ekran boyutuna göre yazı boyutlarını ve buton boyutlarını optimize edin (mobil cihazlar için daha küçük, geniş ekranlar için daha büyük boyutlar).
// 5. Sıfırlama butonunu, mevcut sayaca göre farklı bir renk tonuyla vurgulayın (tıklama sayısı sıfır değilse buton daha belirgin olsun).

export default function Counter() {
  const [count, setCount] = useState(0)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    console.log('Rendering Sonrası')

    let emoji = '😊'
    if (count > 20) emoji = '🎉'
    else if (count > 10) emoji = '😎'

    if (count === 0) {
      document.title = 'Sayaç Uygulaması'
    } else {
      document.title = `Tıklama Sayısı: ${count} ${emoji}`
    }

    // Animasyonu tetiklemek için kısa süreli true yap
    setAnimate(true)
    const timer = setTimeout(() => setAnimate(false), 200)

    return () => clearTimeout(timer)
  }, [count])

  console.log('Rendering')

  const updateCount = () => {
    if (count < 50) setCount((c) => c + 1)
  }

  const resetCount = () => {
    setCount(0)
  }

  const getTextColor = () => {
    if (count > 20) return 'text-red-500'
    if (count > 10) return 'text-yellow-500'
    return 'text-green-500'
  }

  const getResetButtonColor = () => {
    return count === 0
      ? 'bg-gray-300 text-gray-600'
      : 'bg-pink-500 text-white hover:bg-pink-400'
  }

  return (
    <div className="bg-blue-100 h-screen grid place-items-center px-4">
      <div className="border-4 border-blue-400 shadow-lg rounded-lg p-6 text-center bg-white max-w-md w-full">
        <h1
          className={`font-bold tracking-tight pb-6 transition-transform duration-200 ease-in-out 
            ${getTextColor()} 
            ${animate ? 'scale-125' : 'scale-100'}
            text-3xl sm:text-4xl lg:text-5xl`}
        >
          {count} kez tıkladınız
        </h1>

        {count === 50 && (
          <div className="text-red-600 font-semibold mb-4">
            🎉 50'ye ulaştınız!
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={updateCount}
            disabled={count >= 50}
            className={`rounded-md px-6 py-3 font-semibold text-white transition-all duration-200 ease-in-out 
              focus:outline-none focus:ring-2 focus:ring-offset-2
              ${
                count >= 50
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:scale-105 hover:bg-indigo-500 focus:ring-indigo-500'
              } 
              text-sm sm:text-base lg:text-lg`}
          >
            +1
          </button>

          <button
            onClick={resetCount}
            className={`rounded-md px-6 py-3 font-semibold transition-colors duration-200 text-sm sm:text-base lg:text-lg ${getResetButtonColor()}`}
          >
            Sıfırla
          </button>
        </div>
      </div>
    </div>
  )
}
