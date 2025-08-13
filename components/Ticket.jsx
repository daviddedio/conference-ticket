export const Ticket = ({ ticket }) => {
    return (
        <div className=' absolute flex flex-col size-full z-40 text-white pb-5'>
            <img src="/assets/images/logo-full.svg" alt="" className='pt-10 mx-auto' />
            <h1 className="w-[90%] text-3xl sm:text-4xl sm:w-[70%] text-center font-bold pt-10  mx-auto">Congrats, <span className="text-transparent bg-clip-text bg-gradient-to-r from-porange-700 to-white">{ticket.fullname}</span>! Your ticket is ready</h1>

            <p className="w-[90%] text-xl sm:w-[60%] sm:text-2xl mx-auto text-center pt-5 text-neutral-400">We've emailed your ticket to <span className="text-porange-500">{ticket.email}</span> and will send updates in the run up to the event</p>

            <div className="w-[340px] h-38 mx-auto mt-15 relative">
                <img src="/assets/images/pattern-ticket.svg" alt="" className="absolute" />
                <div className="absolute flex flex-row z-30 w-full h-[150px] ">
                    <div className="w-[80%] h-auto flex flex-col">
                        <img src="/assets/images/logo-full.svg" alt="" className='w-48 mt-5 ml-5' />
                        <p className="ml-14 mt-2 text-[10px]">Jan 31, 2025 / Austin, TX</p>
                        <div className="flex flex-row ml-5 mt-5">
                            <img src={ticket.image} alt="" className="w-12 rounded-[10px] mr-3" />
                            <div className="flex flex-col">
                                <p>{ticket.fullname}</p>
                                <div className="flex items-center gap-1">
                                    <img src="/assets/images/icon-github.svg" alt="" className="size-4" />
                                    <p>{ticket.gitUsername}</p>
                                </div>

                            </div>

                        </div>
                    </div>
                    <div className="w-[20%] flex flex-col items-center justify-center">
                        <p className="[writing-mode:vertical-rl] [text-orientation:mixed]">#01609</p>
                    </div>

                </div>

            </div>


        </div>
    )
}