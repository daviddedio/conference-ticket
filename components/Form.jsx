import { InputAvatar } from "./InputAvatar"
import { useState } from "react"

export const Form = ({ setTicket }) => {
    const [preview, setPreview] = useState(null)
    const [visible, setVisible] = useState(['invisible', 'invisible', 'invisible', 'invisible'])

    const [form, setForm] = useState({
        fullname: '',
        email: '',
        gitUsername: '',
        image: preview
    })

    const onInputChange = ({ target }) => {
        const { name, value } = target
        setForm({ ...form, [name]: value })
        console.log(form)
    }

    const validarDatos = () => {
        var valido = 'si'
        setVisible(['invisible', 'invisible', 'invisible', 'invisible'])
        if (!form.image) {
            setVisible(prev => {
                const updated = [...prev];
                updated[0] = 'visible';
                return updated;
            });
            valido = 'no'
        }
        if (!form.fullname) {
            setVisible(prev => {
                const updated = [...prev];
                updated[1] = 'visible';
                return updated;
            });
            valido = 'no'
        }
        if (!form.email) {
            setVisible(prev => {
                const updated = [...prev];
                updated[2] = 'visible';
                return updated;
            });
            valido = 'no'
        }

        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(form.email)) {
            console.log(regex.test(form.email))
            setVisible(prev => {
                const updated = [...prev];
                updated[2] = 'visible';
                return updated;
            });
            valido = 'no'
        }


        if (!form.gitUsername) {
            setVisible(prev => {
                const updated = [...prev];
                updated[3] = 'visible';
                return updated;
            });
            valido = 'no'
        }

        if (valido == 'si') {
            setTicket(form)
        }
    }


    return (
        <div className=' absolute flex flex-col size-full z-40 text-white pb-5'>
            <img src="/assets/images/logo-full.svg" alt="" className='pt-10 mx-auto' />
            <h1 className="w-[90%] text-3xl sm:text-4xl sm:w-[70%] text-center font-bold pt-10  mx-auto">Your Journey to Coding Conf 2025 Starts Here!</h1>
            <p className="w-[90%] text-xl sm:w-[60%] sm:text-2xl mx-auto text-center pt-5 text-neutral-400">Secure your spot at next year's biggest coding conference.</p>
            <InputAvatar prev={preview} setprev={setPreview} setForm={setForm} form={form}  />
            <div className={`flex flex-row items-center w-[340px] mx-auto mb-2 ${visible[0]}`}>
                <img src="/assets/images/icon-info-red.png" alt="" className="size-4" />
                <p className="text-xs text-red-500 ">Please upload a photo under 500kb</p>
            </div>
            <div className="w-[340px] mx-auto mb-3">
                <label htmlFor="fullname">Full name</label>
                <input type="text" name="fullname" id="" className={`cursor-pointer w-full bg-neutral-700 border-[1px]  rounded-md py-2 px-4 ${visible[1] == 'visible' ? 'border-red-500' : 'border-neutral-400'}`} onChange={onInputChange} />
                <div className={`flex flex-row items-center mt-2  ${visible[1]}`}>
                    <img src="/assets/images/icon-info-red.png" alt="" className="size-4" />
                    <p className="text-xs text-red-500 ">Please enter a Full Name</p>
                </div>
            </div>
            <div className="w-[340px] mx-auto mb-3">
                <label htmlFor="email">User Email</label>
                <input type="text" name="email" id="" className={`cursor-pointer w-full bg-neutral-700 border-[1px]  rounded-md py-2 px-4 ${visible[2] == 'visible' ? 'border-red-500' : 'border-neutral-400'}`} onChange={onInputChange} />
                <div className={`flex flex-row items-center mt-2 ${visible[2]}`}>
                    <img src="/assets/images/icon-info-red.png" alt="" className="size-4" />
                    <p className="text-xs text-red-500 ">Please enter an valid email addres</p>
                </div>
            </div>
            <div className="w-[340px] mx-auto mb-3">
                <label htmlFor="gitUsername">Git Hub User</label>
                <input type="text" name="gitUsername" id="" className={`cursor-pointer w-full bg-neutral-700 border-[1px]  rounded-md py-2 px-4 ${visible[3] == 'visible' ? 'border-red-500' : 'border-neutral-400'}`} onChange={onInputChange} />
                <div className={`flex flex-row items-center mt-2 ${visible[3]}`}>
                    <img src="/assets/images/icon-info-red.png" alt="" className="size-4" />
                    <p className="text-xs text-red-500 ">Please enter your git UserName</p>
                </div>
            </div>
            <button className="cursor-pointer w-[340px] mx-auto text-center my-3 py-3 rounded-xl bg-porange-500 text-neutral-900 font-bold" onClick={validarDatos}>Generate my Ticket</button>
        </div>
    )
}