import React from 'react'

const Grid = () => {
 const courses = [
  {
    name: "100 Days of Code: The Complete Python Pro Bootcamp",
    img: "https://files.realpython.com/media/win-10-setup_windows_terminal.a53e3d57c1ea.png",
    actualPrice: 89.99,
    discountedPrice: 14.99,
  },
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    img: "https://blog.teamtreehouse.com/wp-content/uploads/2025/11/Treehouse-Stock-Images-3.jpg",
    actualPrice: 94.99,
    discountedPrice: 16.99,
  },
  {
    name: "The Complete JavaScript Course: From Zero to Expert",
    img: "https://www.javascripttutorial.net/wp-content/uploads/2019/12/JavaScript-Code-Editor-VS-Code.png",
    actualPrice: 84.99,
    discountedPrice: 13.99,
  },
  {
    name: "React - The Complete Guide (Hooks, Routing & State)",
    img: "https://cdn.angularminds.com/blog/cover/Complete%20Guide%20on%20Front-End%20Web%20Development%20with%20React-20240830100833086.jpg",
    actualPrice: 89.99,
    discountedPrice: 15.99,
  },
   {
    name: "Docker Mastery: Kubernetes & Containerization",
    img: "https://www.docker.com/app/uploads/2021/11/container-what-is-container-1110x961.png",
    actualPrice: 79.99,
    discountedPrice: 14.99,
  },
  {
    name: "AWS Certified Solutions Architect Associate",
    img: "https://d2908q01vomqb2.cloudfront.net/fc074d501302eb2b93e2554793fcaf50b3bf7291/2021/03/10/Arch-diagram.jpg",
    actualPrice: 99.99,
    discountedPrice: 17.99,
  },
  {
    name: "Master the Coding Interview: Data Structures & Algorithms",
    img: "https://images.ctfassets.net/aq13lwl6616q/7vJ1YM2EOOtaM8dRBOGTl3/b906c26fed9cc479eb44164c205ff2bd/8.png",
    actualPrice: 74.99,
    discountedPrice: 12.99,
  },
  {
    name: "Machine Learning, Data Science & AI Engineering",
    img: "https://www.ibm.com/content/adobe-cms/us/en/think/topics/neural-networks/jcr:content/root/table_of_contents/body-article-8/image_456123789.coreimg.png/1793727723282/iclh-diagram-batch-01-03-deepneuralnetwork.png",
    actualPrice: 109.99,
    discountedPrice: 19.99,
  },
  {
    name: "Complete Ethical Hacking & Network Security",
    img: "https://static.vecteezy.com/system/resources/previews/070/700/811/large_2x/cybersecurity-lock-on-keyboard-digital-protection-data-encryption-and-secure-network-access-concept-photo.jpeg",
    actualPrice: 84.99,
    discountedPrice: 15.99,
  },
  {
    name: "SQL & Database Design for Developers",
    img: "https://www.sqlservertutorial.net/wp-content/uploads/What-is-SQL-Server-SQL-Server-Architecture.png",
    actualPrice: 69.99,
    discountedPrice: 11.99,
  },
 ];
    
  return (
    
    <>


      <div className="flex flex-wrap justify-around ">
        {courses.map((data) => (
          <div key={data.name} className="relative m-10 w-full max-w-xs overflow-hidden rounded-lg bg-white shadow-md">
            <a href="#">
              <img
                className="h-60 rounded-t-lg  w-full"
                src={data.img}
                alt="product image"
              />
            </a>
            <span className="absolute top-0 left-0 w-28 translate-y-4 -translate-x-6 -rotate-45 bg-black text-center text-sm text-white">
              Sale
            </span>
            <div className="mt-2 px-5 pb-5">
              <a href="#">
                <h5 className="text-xl font-semibold tracking-tight text-slate-900">
                  {data.name}
                </h5>
              </a>
              <div className="mt-1.5 mb-1.5 flex items-center">
                <span className="mr-2 rounded bg-yellow-200 px-2.5 py-0.5 text-xs font-semibold">
                  5.0
                </span>
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
              </div>
              <span className="text-md/4 line-through  text-slate-900 ">{data.actualPrice}</span>

              <div className="flex items-center justify-between mt-2">
                <p>
                  <span className="text-3xl font-bold text-slate-900">
                    Rs. {data.discountedPrice}
                  </span>
                </p>
                <a
                  href="#"
                  className="flex items-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="mr-2 h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Join
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Grid