import React, { useState, useEffect } from 'react';
import { FiCheckCircle, FiClock, FiTruck, FiHome } from 'react-icons/fi';

const OrderTracking = ({ order }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const statusSteps = ['confirmed', 'processing', 'shipped', 'in_transit', 'delivered'];
    const currentIndex = statusSteps.indexOf(order.status);
    setProgress(((currentIndex + 1) / statusSteps.length) * 100);
  }, [order.status]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <FiCheckCircle className='text-2xl text-blue-600' />;
      case 'processing':
        return <FiClock className='text-2xl text-yellow-600' />;
      case 'shipped':
        return <FiTruck className='text-2xl text-orange-600' />;
      case 'in_transit':
        return <FiTruck className='text-2xl text-purple-600' />;
      case 'delivered':
        return <FiHome className='text-2xl text-green-600' />;
      default:
        return <FiCheckCircle className='text-2xl text-gray-400' />;
    }
  };

  const getStatusLabel = (status) => {
    return {
      confirmed: 'Order Confirmed',
      processing: 'Processing',
      shipped: 'Shipped',
      in_transit: 'In Transit',
      delivered: 'Delivered',
      cancelled: 'Cancelled'
    }[status] || status;
  };

  return (
    <div className='bg-white rounded-lg p-6 shadow-md'>
      <h2 className='text-2xl font-bold mb-8'>Order Tracking</h2>

      {/* Order Header */}
      <div className='mb-8 p-4 bg-blue-50 rounded-lg'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
          <div>
            <p className='text-gray-600 text-sm'>Order ID</p>
            <p className='font-bold'>{order.id}</p>
          </div>
          <div>
            <p className='text-gray-600 text-sm'>Order Date</p>
            <p className='font-bold'>{order.date}</p>
          </div>
          <div>
            <p className='text-gray-600 text-sm'>Tracking Number</p>
            <p className='font-bold text-blue-600'>{order.trackingNumber}</p>
          </div>
          <div>
            <p className='text-gray-600 text-sm'>Est. Delivery</p>
            <p className='font-bold'>{order.estimatedDelivery}</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className='mb-8'>
        <div className='bg-gray-200 rounded-full h-2 mb-4'>
          <div
            className='bg-green-500 h-2 rounded-full transition-all duration-500'
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className='text-center text-sm text-gray-600'>
          {Math.round(progress)}% Complete
        </p>
      </div>

      {/* Timeline */}
      <div className='mb-8'>
        <h3 className='text-lg font-bold mb-6'>Order Timeline</h3>
        <div className='space-y-6'>
          {order.timeline.map((event, index) => (
            <div key={index} className='flex gap-4'>
              <div className='flex flex-col items-center'>
                {getStatusIcon(event.status)}
                {index < order.timeline.length - 1 && (
                  <div className='w-1 h-12 bg-gray-300 my-2' />
                )}
              </div>
              <div className='pb-4 flex-1'>
                <h4 className='font-bold text-lg'>
                  {getStatusLabel(event.status)}
                </h4>
                <p className='text-gray-600 text-sm'>
                  {event.date} at {event.time}
                </p>
                {event.status === order.status && (
                  <span className='inline-block mt-2 text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full'>
                    Current Status
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Address */}
      <div className='border-t pt-6'>
        <h3 className='text-lg font-bold mb-4'>Shipping Address</h3>
        <p className='text-gray-700 whitespace-pre-wrap'>{order.shippingAddress}</p>
      </div>

      {/* Action Buttons */}
      {order.status !== 'delivered' && order.status !== 'cancelled' && (
        <div className='mt-6 flex gap-3'>
          <button className='flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700'>
            Download Invoice
          </button>
          <button className='flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300'>
            Contact Support
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderTracking;
