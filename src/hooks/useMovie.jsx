import { useEffect, useState } from "react";
import { getmovie } from "../apis/movie.service";
import { useQuery } from "@tanstack/react-query";

const useMovie = (category, page) => {

    const [movie, setmovie] = useState([]);
    const [hasMore, setHasMore] = useState(true);


    const { data, isLoading } = useQuery({
        queryKey: ["movie", category, page],
        queryFn: () => getmovie(category, page),
    })

    useEffect(() => {
        if (data) {
            setmovie((prev) => [...prev, ...data]);
        }
    }, [data]);

    return { movie, isLoading, hasMore }
}

export default useMovie