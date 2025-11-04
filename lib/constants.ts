// Define the type for an Event
export interface Event {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

// Export a typed array of events
export const events: Event[] = [
  {
    image: "/images/event1.png",
    title: "Google Cloud Next 2025",
    slug: "google-cloud-next-2025",
    location: "San Francisco, USA",
    date: "April 8–10, 2025",
    time: "9:00 AM – 6:00 PM",
  },
  {
    image: "/images/event2.png",
    title: "JSConf EU 2025",
    slug: "jsconf-eu-2025",
    location: "Berlin, Germany",
    date: "May 23–25, 2025",
    time: "10:00 AM – 5:00 PM",
  },
  {
    image: "/images/event3.png",
    title: "DevFest Kolkata 2025",
    slug: "devfest-kolkata-2025",
    location: "Kolkata, India",
    date: "August 2–3, 2025",
    time: "9:30 AM – 6:30 PM",
  },
  {
    image: "/images/event4.png",
    title: "HackMIT 2025",
    slug: "hackmit-2025",
    location: "Cambridge, MA, USA",
    date: "September 20–21, 2025",
    time: "All Day",
  },
  {
    image: "/images/event5.png",
    title: "AWS re:Invent 2025",
    slug: "aws-reinvent-2025",
    location: "Las Vegas, USA",
    date: "November 30 – December 5, 2025",
    time: "9:00 AM – 8:00 PM",
  },
  {
    image: "/images/event6.png",
    title: "React Summit 2025",
    slug: "react-summit-2025",
    location: "Amsterdam, Netherlands",
    date: "June 12–13, 2025",
    time: "9:00 AM – 6:00 PM",
  },
];
