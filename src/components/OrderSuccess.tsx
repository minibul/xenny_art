import { motion } from 'motion/react';
import { CheckCircle, Package, Mail } from 'lucide-react';

interface OrderSuccessProps {
  isOpen: boolean;
  onClose: () => void;
  orderNumber: string;
}

export function OrderSuccess({ isOpen, onClose, orderNumber }: OrderSuccessProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6"
        >
          <CheckCircle size={48} className="text-green-600" />
        </motion.div>

        {/* Title */}
        <h2 className="text-3xl mb-2 text-black">Order Successful!</h2>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase
        </p>

        {/* Order Number */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600 mb-1">Order Number</p>
          <p className="text-xl text-[var(--creative-orange)]">{orderNumber}</p>
        </div>

        {/* Info Boxes */}
        <div className="space-y-3 mb-6 text-left">
          <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
            <Mail size={20} className="text-blue-600 mt-0.5" />
            <div className="text-sm">
              <p className="text-gray-800 mb-1">Confirmation Email</p>
              <p className="text-gray-600">
                We've sent a confirmation to your email address
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
            <Package size={20} className="text-purple-600 mt-0.5" />
            <div className="text-sm">
              <p className="text-gray-800 mb-1">Shipping Updates</p>
              <p className="text-gray-600">
                You'll receive tracking information once your order ships
              </p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-[var(--creative-teal)] to-[var(--creative-green)] text-white h-12 rounded-lg hover:shadow-lg transition-all duration-300"
        >
          Continue Shopping
        </button>
      </motion.div>
    </motion.div>
  );
}
