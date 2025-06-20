import React from 'react';

const UserCard = ({ user }) => (
  <div className="border dark:border-white dark:text-white dark:bg-gray-800 p-4 rounded-md shadow-sm">
    <img src={user.image} alt={user.firstName} className="w-16 h-16 rounded-full" />
    <h2 className="text-lg font-semibold">{user.firstName} {user.lastName}</h2>
    <p>{user.email}</p>
    <p>{user.phone}</p>
    <p className="text-sm text-gray-500">{user.company?.title}</p>
  </div>
);

export default UserCard;
