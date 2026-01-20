import React from 'react';
import { AlertTriangle, CreditCard } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { formatCurrency, getDaysUntil } from '../utils/format';

interface PaymentReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  payment: {
    installmentName: string;
    amount: number;
    dueDate: string;
  };
  onViewSchedule: () => void;
}

export function PaymentReminderModal({ isOpen, onClose, payment, onViewSchedule }: PaymentReminderModalProps) {
  const daysUntil = getDaysUntil(payment.dueDate);
  const isOverdue = daysUntil < 0;
  const isUrgent = daysUntil <= 7 && daysUntil >= 0;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Payment Reminder">
      <div className="text-center">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
          isOverdue ? 'bg-red-100' : isUrgent ? 'bg-amber-100' : 'bg-blue-100'
        }`}>
          {isOverdue || isUrgent ? (
            <AlertTriangle className={`w-8 h-8 ${isOverdue ? 'text-red-600' : 'text-amber-600'}`} />
          ) : (
            <CreditCard className="w-8 h-8 text-blue-600" />
          )}
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {isOverdue ? 'Payment Overdue' : isUrgent ? 'Payment Due Soon' : 'Upcoming Payment'}
        </h3>

        <div className="mb-6">
          <p className="text-gray-600 mb-3">
            {payment.installmentName}
          </p>
          <p className="text-3xl font-bold text-gray-900 mb-1">
            {formatCurrency(payment.amount)}
          </p>
          <p className={`text-sm ${
            isOverdue ? 'text-red-600 font-semibold' : 
            isUrgent ? 'text-amber-600 font-semibold' : 
            'text-gray-600'
          }`}>
            {isOverdue 
              ? `Overdue by ${Math.abs(daysUntil)} days` 
              : `Due ${daysUntil === 0 ? 'today' : `in ${daysUntil} days`}`
            }
          </p>
        </div>

        {isOverdue && (
          <Alert type="error" className="mb-6">
            <strong>Action Required:</strong> Please make payment immediately to avoid 
            penalties and maintain your contract status.
          </Alert>
        )}

        {isUrgent && (
          <Alert type="warning" className="mb-6">
            Please ensure timely payment to avoid late fees.
          </Alert>
        )}

        <div className="space-y-3">
          <Button fullWidth onClick={onViewSchedule}>
            View Payment Schedule
          </Button>
          <Button fullWidth variant="ghost" onClick={onClose}>
            Remind Me Later
          </Button>
        </div>
      </div>
    </Modal>
  );
}

// Overdue Warning Modal (>60 days)
interface OverdueWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  daysOverdue: number;
  onContactSupport: () => void;
}

export function OverdueWarningModal({ isOpen, onClose, daysOverdue, onContactSupport }: OverdueWarningModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Urgent: Contract at Risk">
      <div className="text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Payment Severely Overdue
        </h3>

        <p className="text-gray-700 mb-6">
          Your payment is overdue by <strong className="text-red-600">{daysOverdue} days</strong>. 
          This may result in contract termination according to the terms of your SPA agreement.
        </p>

        <Alert type="error" className="mb-6">
          <strong>Immediate Action Required:</strong> Please contact our payment team 
          immediately to avoid contract cancellation and legal proceedings.
        </Alert>

        <div className="space-y-3">
          <Button fullWidth onClick={onContactSupport}>
            Contact Support Now
          </Button>
          <Button fullWidth variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>

        <p className="text-xs text-gray-500 mt-4">
          Hotline: +84 28 1234 5678 (24/7)
        </p>
      </div>
    </Modal>
  );
}
