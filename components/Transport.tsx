import React from 'react';
import { BUS_ROUTES } from '../constants';
import { Bus, MapPin, Clock, Navigation } from 'lucide-react';

const Transport: React.FC = () => {
  return (
    <div className="p-4 space-y-6 animate-in slide-in-from-right duration-300">
      
      <div className="bg-vignan-blue rounded-xl p-6 text-white relative overflow-hidden shadow-lg">
        <div className="relative z-10">
            <h2 className="text-xl font-bold mb-1">Boys Hostel Transport</h2>
            <p className="text-blue-200 text-sm">Evening Return Schedule</p>
        </div>
        <Bus className="absolute right-[-10px] bottom-[-10px] text-blue-800 opacity-50" size={100} />
      </div>

      <div className="space-y-4">
        {BUS_ROUTES.map((route) => (
          <div key={route.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:border-blue-200 transition-colors">
            <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-700 font-bold border border-yellow-200">
                        {route.routeNumber.split('-')[1]}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800">{route.destination}</h3>
                        <p className="text-xs text-gray-500">Route No: {route.routeNumber}</p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="flex items-center gap-1 text-vignan-blue font-bold">
                        <Clock size={16} />
                        <span>{route.departureTime}</span>
                    </div>
                    <p className="text-[10px] text-gray-400">Departure</p>
                </div>
            </div>
            
            <div className="p-4 bg-gray-50/50">
                <div className="flex items-start gap-2">
                    <div className="flex flex-col items-center mt-1">
                        <div className="w-2 h-2 rounded-full bg-blue-300"></div>
                        <div className="w-0.5 h-full bg-gray-200 my-0.5 min-h-[20px]"></div>
                        <MapPin size={12} className="text-vignan-blue" />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-2">Stops</p>
                        <div className="flex flex-wrap gap-2">
                             {route.stops.map((stop, i) => (
                                <span key={i} className="text-xs font-medium bg-white border border-gray-200 px-2 py-1 rounded text-gray-700">
                                    {stop}
                                </span>
                             ))}
                        </div>
                    </div>
                </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <h4 className="font-bold text-blue-900 text-sm mb-2 flex items-center gap-2">
            <Navigation size={16} />
            Live Tracking
        </h4>
        <p className="text-xs text-blue-700 mb-3">
            Real-time bus tracking is currently in beta. Ensure location services are enabled.
        </p>
        <button className="w-full py-2 bg-blue-100 hover:bg-blue-200 text-blue-800 text-xs font-bold rounded-lg transition-colors">
            View Live Map (Beta)
        </button>
      </div>

    </div>
  );
};

export default Transport;
