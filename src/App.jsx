import './App.css'
// import Carmy from './assets/cap-army.jpg'
// import Cjoa from './assets/cap-joaninha.jpg'
// import Curs from './assets/cap-ursinho.avif'
import Slider1 from './assets/slider1.png'
import Slider2 from './assets/slider2.png'
import Slider3 from './assets/slider3.png'
import Slider4 from './assets/slider4.png'
import Produto1 from "./assets/produto1.png"
import Produto2 from "./assets/produto2.png"
import Produto3 from "./assets/produto3.png"
import Logo from './assets/logo.webp'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

function App() {

  return (
    <>
      <main>
        <header>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slider1} alt="Slide 1" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider2} alt="Slide 2" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider3} alt="Slide 3" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider4} alt="Slide 3" />
            </SwiperSlide>
          </Swiper>
        </header>
        <section className="produtos">

          {/* Produto 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Produto1} alt="" className="img-card" />
              <h2 className="titulo-card">Camisa CRF Original 2025</h2>
              <p className="desc">Camisa Oficial do Flamengo 2025, autêntica e feita para o verdadeiro torcedor rubro-negro.</p>
              <p className="preco">R$556,00</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (72)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

          {/* Produto 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Produto2} alt="" className="img-card" />
              <h2 className="titulo-card">Chuteira CRF</h2>
              <p className="desc">Chuteira leve e resistente, feita para desempenho e estilo dentro de campo.</p>
              <p className="preco">R$ 77,80</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ☆</span> (15)</div>
              <div className="off">- 5%</div>
            </div>
          </a>

          {/* Produto 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Produto3} alt="" className="img-card" />
              <h2 className="titulo-card">Garrafa CRF</h2>
              <p className="desc">Garrafa do Flamengo, resistente e estilosa para mostrar sua paixão pelo Mengão.</p>
              <p className="preco">R$ 299,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (302)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe src="https://youtu.be/ZN7t-1WmeyM" frameborder="0" allow="autoplay; fullscreen"></iframe>

        </section>
        
        <footer>

          <img src={Logo} alt="" className="logo-footer" />

          <div className="social-icons">
            <div className="icon">
              <img src="" alt="" id="instagram" />
            </div>
            <div className="icon">
              <img src="" alt="" id="discord" />
            </div>
            <div className="icon">
              <img src="" alt="" id="x" />
            </div>
            <div className="icon">
              <img src="" alt="" id="youtube" />
            </div>
          </div>

        </footer>
      </main>
    </>
  )
}

export default App
