import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import api from '../api/axios'
import { toast } from 'react-hot-toast'
import Navbar from '../components/Navbar'
import ServiceCard from '../components/ServiceCard'
import ProfileBalance from '../components/ProfileBalance'

function Home() {

  const [showBalance, setShowBalance] = useState(false)

  const profile = useSelector(state => state.profile.profile)
  const balance = useSelector(state => state.balance.balance)
  const [services, setServices] = useState([])
  const [banners, setBanners] = useState([])

  const navigate = useNavigate()

  useEffect(() => {
    getData()
  }, [])

  const getData = async () => {

    try {

      const [serviceRes, bannerRes] = await Promise.all([
        api.get('/services'),
        api.get('/banner'),
      ])

      setServices(serviceRes.data.data)
      setBanners(bannerRes.data.data)

    } catch (error) {
      toast.error("Gagal mengambil data")
    }
  }

  return (
    <div className="min-h-screen bg-white">

      <Navbar />

      <div className="max-w-6xl mx-auto p-6">

        <ProfileBalance 
          profile={profile}
          balance={balance}
          showBalance={showBalance}
          setShowBalance={setShowBalance}
        />

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 mb-10">

          {services.map((item) => (
            <ServiceCard
              key={item.service_code}
              item={item}
              onClick={() =>
                navigate('/payment', {
                  state: item,
                })
              }
            />
          ))}

        </div>

        <div>

          <h2 className="text-2xl font-bold mb-4">
            Temukan promo menarik
          </h2>

          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 mb-10">

            {banners.map((item) => (
              <img
                key={item.banner_name || item.banner_image}
                src={item.banner_image}
                alt="banner"
                className="rounded-xl w-72 flex-shrink-0 object-cover"
              />
            ))}

          </div>

        </div>

      </div>

    </div>
  )
}

export default Home