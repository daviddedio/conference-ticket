import { useState, useRef } from 'react';

export const InputAvatar = ({ prev, setprev, setForm, form }) => {
    const inputRef = useRef();

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file.size > 5000) { 
            alert("Photo size more than 5000kb isn't apropiated"); 
            return }
        if (file && file.type.startsWith('image/')) {
            setprev(URL.createObjectURL(file));
            updateForm(file)
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file.size > 5000) {
            alert("Photo size more than 5000kb isn't apropiated");  
            return }
        if (file && file.type.startsWith('image/')) {
            setprev(URL.createObjectURL(file));
            updateForm(file)
        }
        e.stopPropagation()
    };



    const updateForm = (file) => {
        console.log(file)
        setForm({ ...form, ['image']: URL.createObjectURL(file) })
    }

    const handleClick = () => inputRef.current.click();

    const removeImage = (e) => {
        e.stopPropagation()
        setprev(null)
        if (inputRef.current) {
            inputRef.current.value = null
            setForm({ ...form, ['image']: null })
        }
    }

    const changeImage = (e) => {
        e.stopPropagation()
        handleClick()
    }

    return (
        <div className=' relative w-[340px] mx-auto  mt-5'>
            <h2 className='text-white '>Upload Avatar</h2>
            <div
                className=" w-[340px] h-30 border-2 border-dashed bg-neutral-700 border-neutral-400 rounded-lg flex items-center justify-center cursor-pointer hover:border-blue-500 transition"
                onClick={handleClick}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    accept="image/*"
                    ref={inputRef}
                    onChange={handleFileChange}
                    className="hidden"
                />
                <div className='absolute flex flex-col'>
                    <img
                        src={prev ? prev : '/assets/images/icon-upload.svg'}
                        alt="Preview"
                        className="size-15 rounded-lg mx-auto my-3"
                    />

                    {prev
                        ? <div className='flex flex-row gap-4 justify-center mb-3'>
                            <button className='text-white bg-neutral-700 text-center px-3 border-neutral-700 border-[1px] rounded-[5px] text-[12px] hover:underline' onClick={removeImage}>Remove Image</button>
                            <button className='text-white bg-neutral-700 border-neutral-700 text-center px-3 border-[1px] rounded-[5px] text-[12px] hover:underline' onClick={changeImage}>Change Image</button>
                        </div>
                        :
                        <p className=" text-sm text-white">Drag and drop or click to upload</p>
                    }
                </div>
            </div>
            <div className='flex flex-row items-center mt-2'>
                <img src="/assets/images/icon-info.svg" alt="" />
                <p className="text-xs text-gray-400 ">Upload your photo (JPG or PNG, max size: 5MB)</p>
            </div>
        </div>
    );
}