import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Api = () => {
     const [ musics, setMusics ]= useState([])
    const [loading, setLoading] = useState(true)

    
    useEffect(() => {
        let url = "https://music-api-vt5k.onrender.com/music"
        // let url = "http://localhost:4090/music"

        axios.get(url)
            .then((response) => {
                console.log(response.data)
                setMusics(response.data)
                setLoading(false)
            })
            .catch((error) => {
                console.error('There was an error making the request:', error)
            });
        const timer = setTimeout(() => {
            setLoading(false)
        }, 10000);

        return () => clearTimeout(timer);
    }, [])
  return (
    <>
         {loading ? <div className='spinner-border text-success' role='status'>
                <span className='visually-hidden'>Loading...</span>
            </div> : (
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginTop: '100px' }}>
                    {musics.map((music, index) => (
                        <div key={index} style={{ backgroundColor: 'pink', color: 'white', padding: '20px', borderRadius: '20px', width:"300px" }}>
                            <img src={music.SongImage} width={200} height={200} style={{ marin: '0px auto', borderRadius: '20px' }} /> 
                            <p>{music.title}</p>
                            < p className='border border-2 border-secondary bg-secondary rounded-5'>Song URL: {music.songUrl}</p>
                            {/* <button >PLAY SONG {music.songUrl}</button> */}
                            <p>{music.artist}</p>
                            <p>{music.genre}</p>
                            {/* <button style={{ border: 'none', padding: '15px 30px', borderRadius: '30px' }}>Add to Cart</button> */}
                        </div>
                    ))}

                </div>
            )
            }
    </>
  )
}

export default Api