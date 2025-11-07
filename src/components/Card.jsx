import React from 'react'

const Card = (props) => {
  return (
    <div>
        <div class="flex flex-col bg-white border border-gray-200 shadow-2xs rounded-xl dark:bg-neutral-900 dark:border-neutral-700 dark:shadow-neutral-700/70 w-[400px] m-4">
  <img class="w-full h-auto rounded-t-xl" src={props.card.imageUrl} alt="Card Image" />
  <div class="p-4 md:p-5">
    <h3 class="text-lg font-bold text-gray-800 dark:text-white">
     {props.card.name}
    </h3>
    <p class="mt-1 text-gray-500 dark:text-neutral-400">
      {props.card.description}
    </p>
    <a class="mt-2 py-2 px-3 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-gray-900 text-white hover:bg-gray-900 focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none" href="#">
      Enroll Now
    </a>
  </div>
</div>
    </div>
  )
}

export default Card