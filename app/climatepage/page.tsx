
function page() {
  return (
    <div>
        <iframe
        src="https://weather-blog-alpha.vercel.app/embed/weather"
        title="Abha Trip Weather"
        width="100%"
        height="560"
        // style="border: 0; border-radius: 12px;"
        loading="lazy"
        ></iframe>
    </div>
  )
}

export default page