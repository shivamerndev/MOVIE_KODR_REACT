import { getPoster, getTrending } from '../apis/home.service'
import { useQuery } from '@tanstack/react-query'
import { useDispatch, useSelector } from 'react-redux'
import { setShowSideNav, setShowTopNav } from '../redux/reducers/navSlice'
import { useEffect } from 'react'

const useHome = () => {

    const dispatch = useDispatch()
    let category = useSelector((state) => state.category.category)

    const { data: trendingData, isLoading } = useQuery({
        queryKey: ['trending', category],
        queryFn: () => getTrending(category),
        staleTime: 1000 * 60 * 5,
    })

    const { data: poster } = useQuery({
        queryKey: ['poster'],
        queryFn: getPoster
    })

    useEffect(() => {
        if (!isLoading) {
            dispatch(setShowSideNav(true))
            dispatch(setShowTopNav(true))
        }
    }, [isLoading, dispatch])

    return { poster, trendingData, isLoading }
}

export default useHome