import RatingProgressBar from "./RatingProgressBar"

const Rating = () => {
  return (
    <section className="w-full h-full min-w-0 md:pr-6
    lg:pt-6 md:border-r-[0.5px] border-[#C8CBD9]
    dark:border-gray-500">
      <div className="mb-5">
          <h3 className="dark:text-white
          mb-3.5">
            Your Rating
          </h3>
          <p className="text-sm md:text-base mb-5
          text-gray-400">
           Lorem ipsum dolor sit amet, consectetur
          </p>
        </div>
        <RatingProgressBar />
    </section>
  )
}

export default Rating