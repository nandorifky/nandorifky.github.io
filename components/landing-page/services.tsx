import { Search, FileText, TrendingUp } from "lucide-react"

const services = [
  {
    id: 1,
    title: "SEO Strategy",
    description: "Comprehensive SEO planning tailored to your business goals and target audience.",
    icon: Search,
    color: "bg-[#f47121]",
  },
  {
    id: 2,
    title: "Content Creation",
    description: "High-quality, engaging content that resonates with your audience and ranks well.",
    icon: FileText,
    color: "bg-[#f47121]",
  },
  {
    id: 3,
    title: "Performance Analysis",
    description: "Detailed analytics and reporting to track progress and optimize results.",
    icon: TrendingUp,
    color: "bg-[#f47121]",
  },
]

export default function Services() {
  return (
    <section id="services" className="my-20">
      <h2 className="text-black dark:text-white mb-6 text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
        My
        <span className="block text-[#f47121] dark:text-[#f47121]">SEO Services</span>
      </h2>
      <p className="mb-12 max-w-2xl text-gray-700 dark:text-gray-300">
        As an SEO enthusiast and professional freelancer, I help businesses grow through effective search engine optimization. 
        My approach combines sharp research with audience empathy to create content that ranks and converts.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="card p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className={`${service.color} w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm`}>
              <service.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">{service.title}</h3>
            <p className="text-gray-700 dark:text-gray-300">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
