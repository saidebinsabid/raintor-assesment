import React from "react";

import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import { useRef, useEffect } from "react";
import UserCard from "../Components/UserCard";

const fetchUsers = async ({ pageParam = 0 }) => {
   const baseURL = "/api";

  const res = await axios.get(
    `${baseURL}/users/GetUsersList?take=10&skip=${pageParam}`
  );
  return res.data;
};

const UserFeed = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isError,
    error,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    getNextPageParam: (lastPage, allPages) => {
      const nextSkip = allPages.length * 10;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });

  const loaderRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage) fetchNextPage();
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  if (isLoading)
    return (
      <div>
        <span className="loading loading-ring loading-xl"></span>
      </div>
    );
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div className="w-11/12 mx-auto">
      <div className="text-center space-y-6">
        <h1 className="text-xl lg:text-3xl font-medium dark:text-white">
          Task-3
        </h1>
        <h2 className="font-bold dark:text-white text-3xl lg:text-7xl leading-relaxed tracking-wider">
          Build a scrollable,
          <span className="bg-black py-2 px-5 text-white rounded-2xl">
            paginated
          </span>
          user list from{" "}
          <span className="bg-black py-2 px-5 text-white rounded-2xl">API</span>
        </h2>
      </div>
      <div className=" grid grid-cols-1 lg:grid-cols-4 gap-4 ">
        {data.pages
          .flatMap((page) => page.users)
          .map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        <div ref={loaderRef} className="h-12 flex justify-center items-center">
          {isFetchingNextPage && (
            <span className="loading loading-ring loading-xl"></span>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserFeed;
