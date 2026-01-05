import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { closeMenu } from '../utils/appSlice'
import { useSearchParams } from 'react-router-dom'
import Comments from './Comments'
import LiveChat from './LiveChat'

const WatchPage = () => {
    const [searchParams] = useSearchParams()
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(closeMenu())
    }, [dispatch])

    return (

        <div className='flex flex-col w-full'>
            <div className='px-2 flex flex-col lg:flex-row justify-start items-start gap-4'>

                {/* VIDEO */}
                <div className='w-full lg:w-[70%] self-start'>
                    <div className='w-full aspect-video'>
                        <iframe
                            className='w-full h-full block rounded-lg'
                            src={'https://www.youtube.com/embed/' + searchParams.get('v')}
                            title='YouTube video player'
                            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                            allowFullScreen
                        />
                    </div>
                </div>

                {/* LIVE CHAT */}
                <div className='w-full lg:w-[30%] self-start'>
                    <LiveChat />
                </div>
            </div>

            <Comments />
        </div>
    )
}

export default WatchPage;
