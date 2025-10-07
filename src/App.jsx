import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [num, setNum] = useState(false)
  const [char, setChar] = useState(false)
  const [pass, setPass] = useState("")

  const passwordref = useRef(null)

  const passgen = useCallback(() => {
    let pas = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (num) str += "0123456789"
    if (char) str += "!@#$%^&*()-_=+\\|[]{}:;/?.<>"

    for (let i = 1; i <= length; i++) {
      let car = Math.floor(Math.random() * str.length)

      pas += str.charAt(car)


    }
    setPass(pas)


  }, [length, num, char, setPass])

  const copytoclipboard = useCallback(()=> {
    passwordref.current?.select();
    window.navigator.clipboard.writeText(pass)
  },[pass])

  useEffect(() =>{
    passgen()
  }, [length, num, char, passgen])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-black bg-gray-700'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input
            type="text"
            value={pass}
            className="outline-none w-full py-1 px-3"
            placeholder="password"
            readOnly
            ref={passwordref}

          />
          <button 
          onClick={copytoclipboard}
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>


        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input
              type="range"
              min={0}
              max={1000}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setLength(parseInt(e.target.value)) }}
            />
            <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={num}
              id='numinput'
              onChange={() => {
                setNum((prev) => !prev);
              }}
            />
            <label htmlFor="numinput">NUMBERS</label>

          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox" 
              defaultChecked={char}
              id="charinput"
              onChange={() => {
                setChar((prev) => !prev);
              }}
            />
            <label htmlFor="charinput">CHARACTERS</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App

