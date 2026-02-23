"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { useGetOrderDetailsQuery } from "@/redux/api/admin/orderApi";
import { Loader2, X } from "lucide-react";
import Image, { StaticImageData } from "next/image";

interface Product {
  name: string;
  image: string;
  quantity: number;
}

interface OrderRecord {
  id: string;
  orderNumber: string;
  products: Product[];
  customerName: string;
  customerAvatar: StaticImageData;
  email: string;
  price: string;
  totalQuantity: number;
  status: string;
  isUpdating?: boolean;
}

interface OrderTableProps {
  orderData: OrderRecord[];
  onStatusChange?: (orderId: string, newStatus: string) => void;
}

// API Response Interfaces
interface OrderProduct {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  createdAt: string;
  updatedAt: string;
  product: {
    id: string;
    name: string;
    price: number;
    images: string[];
    availability: string;
    quantity: number;
  };
}

interface ShippingAddress {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  createdAt: string;
  updatedAt: string;
}

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface OrderDetailsResult {
  id: string;
  orderId: string;
  userId: string;
  totalAmount: number;
  isPaid: boolean;
  status: string;
  cancelReason: string | null;
  shippingAddressId: string;
  paymentMethodId: string;
  paymentIntentId: string;
  createdAt: string;
  updatedAt: string;
  products: OrderProduct[];
  shippingAddress: ShippingAddress;
  user: User;
}

interface OrderDetailsResponse {
  success: boolean;
  message: string;
  result: OrderDetailsResult;
}

const statusOptions = [
  { value: "Pending", label: "Order Pending" },
  { value: "Processed", label: "Order Processed" },
  { value: "Shipped", label: "Order Shipped" },
  { value: "InRoute", label: "Order in Route" },
  { value: "Delivered", label: "Order Delivered" },
];

const getStatusLabel = (status: string) => {
  const option = statusOptions.find((opt) => opt.value === status);
  return option ? option.label : status;
};

const isOrderDelivered = (status: string) => {
  return status === "Delivered";
};

export default function OrderListTable({
  orderData,
  onStatusChange,
}: OrderTableProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Use conditional fetching - only fetch when we have an ID
  const {
    data: orderDetailsResponse,
    isLoading: isOrderDetailsLoading,
    isFetching,
  } = useGetOrderDetailsQuery(selectedOrderId!, {
    skip: !selectedOrderId,
  });

  const handleRowClick = (orderId: string) => {
    setSelectedOrderId(orderId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Don't clear selectedOrderId immediately to keep data in cache
    setTimeout(() => setSelectedOrderId(null), 300);
  };

  const handleStatusChange = (orderId: string, newStatus: string) => {
    onStatusChange?.(orderId, newStatus);
  };

  // Get order details from response
  const orderDetails = orderDetailsResponse?.result;

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-t border-[#D1D6DB]">
            <tr>
              <th className="text-left py-4 px-6 font-semibold text-default">
                Order ID
              </th>
              <th className="text-left py-4 px-6 font-semibold text-default">
                Products
              </th>
              <th className="text-left py-4 px-6 font-semibold text-default">
                Name
              </th>
              <th className="text-left py-4 px-6 font-semibold text-default">
                Email Address
              </th>
              <th className="text-left py-4 px-6 font-semibold text-default">
                Price
              </th>
              <th className="text-left py-4 px-6 font-semibold text-default">
                Quantity
              </th>
              <th className="text-center py-4 px-6 font-semibold text-default">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {orderData?.map((order) => {
              const isDelivered = isOrderDelivered(order.status);
              const isUpdating = order.isUpdating || false;

              return (
                <tr
                  key={order.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleRowClick(order.id)}
                >
                  <td className="py-4 px-6 text-gray-900 font-medium">
                    #{order.orderNumber}
                  </td>

                  <td className="py-4 px-6">
                    <div className="space-y-2">
                      {order.products.map((product, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="relative w-8 h-8 rounded-md overflow-hidden flex-shrink-0">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="32px"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-gray-900 font-medium text-sm truncate">
                              {product.name}
                            </div>
                          </div>
                        </div>
                      ))}
                      {order.products.length === 0 && (
                        <span className="text-gray-500 text-sm">
                          No products
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden">
                        <Image
                          src={order.customerAvatar || "/placeholder.svg"}
                          alt={order.customerName}
                          fill
                          className="object-cover"
                          sizes="32px"
                        />
                      </div>
                      <span className="text-gray-900 font-medium">
                        {order.customerName}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 px-6 text-gray-600">{order.email}</td>

                  <td className="py-4 px-6 text-gray-900 font-medium">
                    {order.price}
                  </td>

                  <td className="py-4 px-6 text-gray-900 text-center">
                    {order.totalQuantity}
                  </td>

                  <td
                    className="py-4 px-6 flex items-center justify-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {isUpdating ? (
                      <div className="w-40 flex items-center justify-center py-2">
                        <Loader2 className="h-4 w-4 animate-spin text-orange-500" />
                      </div>
                    ) : (
                      <Select
                        value={order.status}
                        onValueChange={(value) =>
                          handleStatusChange(order.id, value)
                        }
                        disabled={isDelivered || isUpdating}
                      >
                        <SelectTrigger
                          className={`w-40 ${
                            isDelivered
                              ? "bg-green-100 text-green-800 cursor-not-allowed"
                              : "bg-[#FEEAD1] text-default hover:bg-orange-100"
                          } rounded-[80px]`}
                        >
                          <SelectValue>
                            {getStatusLabel(order.status)}
                            {isDelivered && " ✓"}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {statusOptions.map((status) => (
                            <SelectItem
                              key={status.value}
                              value={status.value}
                              disabled={isDelivered}
                            >
                              {status.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={handleCloseModal}
            />

            {/* Modal */}
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium text-gray-900">
                    Order Details
                  </h3>
                  <button
                    onClick={handleCloseModal}
                    className="text-gray-400 hover:text-gray-500"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                {isOrderDetailsLoading || isFetching ? (
                  <div className="flex justify-center items-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
                    <span className="ml-2 text-gray-600">
                      Loading order details...
                    </span>
                  </div>
                ) : orderDetails ? (
                  <div className="space-y-6">
                    {/* Order Header */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-700">
                          Order ID
                        </h4>
                        <p className="text-gray-900">
                          #{orderDetails.orderId}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700">Status</h4>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            orderDetails.status === "Delivered"
                              ? "bg-green-100 text-green-800"
                              : orderDetails.status === "Processed"
                              ? "bg-blue-100 text-blue-800"
                              : orderDetails.status === "Shipped"
                              ? "bg-purple-100 text-purple-800"
                              : orderDetails.status === "InRoute"
                              ? "bg-indigo-100 text-indigo-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {orderDetails.status}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700">
                          Total Amount
                        </h4>
                        <p className="text-gray-900 font-medium">
                          ${orderDetails.totalAmount.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700">
                          Payment Status
                        </h4>
                        <p
                          className={`font-medium ${
                            orderDetails.isPaid
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {orderDetails.isPaid ? "Paid" : "Unpaid"}
                        </p>
                      </div>
                    </div>

                    {/* Customer Information */}
                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-700 mb-3">
                        Customer Information
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Full Name</p>
                          <p className="text-gray-900">
                            {orderDetails.user.firstName}{" "}
                            {orderDetails.user.lastName}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Email</p>
                          <p className="text-gray-900">
                            {orderDetails.user.email}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-700 mb-3">
                        Shipping Address
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Full Name</p>
                          <p className="text-gray-900">
                            {orderDetails.shippingAddress.fullName}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Phone</p>
                          <p className="text-gray-900">
                            {orderDetails.shippingAddress.phone}
                          </p>
                        </div>
                        <div className="md:col-span-2">
                          <p className="text-sm text-gray-600">Address</p>
                          <p className="text-gray-900">
                            {orderDetails.shippingAddress.address},{" "}
                            {orderDetails.shippingAddress.city},{" "}
                            {orderDetails.shippingAddress.state},{" "}
                            {orderDetails.shippingAddress.country} -{" "}
                            {orderDetails.shippingAddress.zipCode}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Products */}
                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-700 mb-3">
                        Products ({orderDetails.products.length})
                      </h4>
                      <div className="space-y-4">
                        {orderDetails.products.map((product: any) => (
                          <div
                            key={product.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              {product.product?.images?.[0] && (
                                <div className="relative w-12 h-12 rounded-md overflow-hidden">
                                  <Image
                                    src={product.product.images[0]}
                                    alt={product.product.name || "Product"}
                                    fill
                                    className="object-cover"
                                    sizes="48px"
                                    onError={(e) => {
                                      e.currentTarget.src = "/placeholder.svg";
                                    }}
                                  />
                                </div>
                              )}
                              <div>
                                <p className="font-medium text-gray-900">
                                  {product.product?.name || "Unknown Product"}
                                </p>
                                <p className="text-sm text-gray-600">
                                  SKU: {product.productId}
                                </p>
                                <p className="text-sm text-gray-600">
                                  Unit Price: ${product.price}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-gray-900">
                                ${(product.price * product.quantity).toFixed(2)}
                              </p>
                              <p className="text-sm text-gray-600">
                                Qty: {product.quantity}
                              </p>
                              <p className="text-sm text-gray-600">
                                Stock: {product.product?.quantity || "N/A"}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Dates */}
                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-700 mb-3">
                        Order Timeline
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Created At</p>
                          <p className="text-gray-900">
                            {new Date(
                              orderDetails.createdAt
                            ).toLocaleString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Last Updated</p>
                          <p className="text-gray-900">
                            {new Date(
                              orderDetails.updatedAt
                            ).toLocaleString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Additional Info */}
                    {orderDetails.cancelReason && (
                      <div className="border-t pt-4">
                        <h4 className="font-semibold text-gray-700 mb-3">
                          Cancellation Reason
                        </h4>
                        <p className="text-gray-900 bg-red-50 p-3 rounded-lg">
                          {orderDetails.cancelReason}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">
                      Unable to load order details. Please try again.
                    </p>
                  </div>
                )}
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-orange-600 text-base font-medium text-white hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}