import React from 'react';

const ActivityCard = ({ title, description, icon, tag }) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
      <div className="flex items-center mb-2">
        {icon && <span className="text-2xl mr-2">{icon}</span>}
        <h2 className="text-xl font-bold text-purple-700">{title}</h2>
      </div>
      <p className="text-gray-700 mb-3">{description}</p>
      {tag && (
        <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
          {tag}
        </span>
      )}
    </div>
  );
};

export default ActivityCard;
