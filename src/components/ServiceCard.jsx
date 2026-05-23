function ServiceCard({ item, onClick }) {

  return (
    <div
      onClick={onClick}
      className="p-4 cursor-pointer text-center flex-shrink-0">

      <img
        src={item.service_icon}
        alt=""
        className="w-12 h-12 mx-auto"
      />

      <p className="mt-3 text-sm font-medium">
        {item.service_name}
      </p>

    </div>
  )
}

export default ServiceCard