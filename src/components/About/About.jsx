import React from 'react'

export default function About() {
  return (
      <div className="py-16 bg-green-100">
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  <div className="md:6/12 lg:w-3/12">
                      <img
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuDP407tSUJIFX1F07FjMhrARq-oKKHfXvTg&s"
                          alt="image"
                      />
                  </div>
                  <div className="md:7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          React development is carried out by passionate developers
                      </h2>
                      <p className="mt-6 text-gray-600">
                         React development is carried out by passionate developers who are constantly
                          exploring new ways to build fast, interactive, and user-friendly web applications.
                           These developers focus on creating reusable components, maintaining clean and
                            efficient code, and improving user experience through modern design practices. 
                           
                      </p>
                      <p className="mt-4 text-gray-600">
                          Nobis minus voluptatibus pariatur dignissimos libero quaerat iure expedita at?
                          Asperiores nemo possimus nesciunt dicta veniam aspernatur quam mollitia.
                      </p>
                  </div>
              </div>
          </div>
      </div>
  );
}