import './App.css'
import Card from './components/card'

function App() {
  const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 55,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 60,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 50,
    location: "Chennai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    datePosted: "3 weeks ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 75,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    companyName: "Netflix",
    datePosted: "1 week ago",
    post: "Frontend Platform Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 85,
    location: "Remote, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Web Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 58,
    location: "Noida, India"
  },
  {
    brandLogo: "https://cdn-icons-png.flaticon.com/128/5969/5969324.png",
    companyName: "Uber",
    datePosted: "6 weeks ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg",
    companyName: "Airbnb",
    datePosted: "2 months ago",
    post: "UI Software Engineer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: 65,
    location: "Remote, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    companyName: "Spotify",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 52,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://cdn-icons-png.flaticon.com/128/888/888835.png",
    companyName: "Adobe",
    datePosted: "8 weeks ago",
    post: "Product UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 72,
    location: "Pune, India"
  }
];


  return (
     <div className='parent'>
       {jobOpenings.map(function(elem, idx){
        return <div key={idx}>
          <Card src={elem.brandLogo} companyName={elem.companyName} postDate={elem.datePosted} role={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>;
        </div>
        
      })}
     </div>
  )
}

export default App
