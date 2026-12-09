
function page() {
  return (
    <div>
        <iframe
        src="https://weather-blog-alpha.vercel.app/embed/weather?lat=18.21666667&lng=42.5&start=2027-03-03&end=2027-03-18"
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