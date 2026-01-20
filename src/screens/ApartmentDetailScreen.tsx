import React, { useState } from 'react';
import { FileText, CreditCard, Receipt, Home, Phone, X, AlertCircle } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Tabs } from '../components/ui/Tabs';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { mockApartments, mockPaymentSchedule, mockPaymentStatements } from '../data/mockData';
import { formatCurrency, formatDate } from '../utils/format';

export function ApartmentDetailScreen() {
  const { setCurrentScreen, selectedApartment } = useApp();
  const [activeTab, setActiveTab] = useState('contract');
  const [selectedPayment, setSelectedPayment] = useState<typeof mockPaymentSchedule[0] | null>(null);
  
  const apartment = selectedApartment || mockApartments[0];

  // Accounting contact info
  const accountingPhone = '+84-28-3910-8888';
  const accountingEmail = 'accounting@capitaland.com.vn';

  // Check for overdue payments
  const overduePayments = mockPaymentSchedule.filter(p => p.status === 'overdue');
  const hasOverdue = overduePayments.length > 0;

  // Calculate outstanding for a payment
  const getOutstanding = (payment: typeof mockPaymentSchedule[0]) => {
    if (payment.status === 'paid') return 0;
    return payment.amount;
  };

  const handleCallAccounting = () => {
    window.location.href = `tel:${accountingPhone}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title={apartment.projectName}
        showBack 
        onBack={() => setCurrentScreen('my-apartments')}
      />

      {/* Header Info */}
      <div className="px-6 py-6 bg-white border-b border-gray-200">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Unit {apartment.unitCode}</h2>
            <p className="text-gray-600">{apartment.projectName}</p>
          </div>
          <Badge 
            variant={
              apartment.status === 'Paying' ? 'warning' :
              apartment.status === 'Signed' ? 'success' :
              'danger'
            }
          >
            {apartment.status}
          </Badge>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Total Value</p>
            <p className="font-bold text-gray-900">{formatCurrency(apartment.totalValue)}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Payment Progress</p>
            <p className="font-bold text-green-600">{apartment.paymentProgress}%</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={[
          { id: 'contract', label: 'Contract' },
          { id: 'payments', label: 'Payments' },
          { id: 'statements', label: 'Statements' },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Tab Content */}
      <div className="px-6 py-6">
        {activeTab === 'contract' && (
          <div className="space-y-4">
            <Card padding="md">
              <h3 className="font-semibold text-gray-900 mb-4">Contract Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">SPA Number</span>
                  <span className="text-sm font-medium text-gray-900">{apartment.spaNumber}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">SPA Date</span>
                  <span className="text-sm font-medium text-gray-900">{formatDate(apartment.spaDate)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Expected Handover</span>
                  <span className="text-sm font-medium text-gray-900">{formatDate(apartment.expectedHandoverDate)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Built Area</span>
                  <span className="text-sm font-medium text-gray-900">{apartment.builtArea} m²</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Usable Area</span>
                  <span className="text-sm font-medium text-gray-900">{apartment.usableArea} m²</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-sm text-gray-600">Handover Area</span>
                  <span className="text-sm font-medium text-gray-900">{apartment.handoverArea} m²</span>
                </div>
              </div>
            </Card>

            <Card padding="md">
              <h3 className="font-semibold text-gray-900 mb-4">Financial Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Net Selling Price</span>
                  <span className="text-sm font-medium text-gray-900">{formatCurrency(apartment.netSellingPrice)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Land Value Deduction</span>
                  <span className="text-sm font-medium text-gray-900">{formatCurrency(apartment.landValueDeduction)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Total VAT</span>
                  <span className="text-sm font-medium text-gray-900">{formatCurrency(apartment.totalVAT)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Maintenance Fee</span>
                  <span className="text-sm font-medium text-gray-900">{formatCurrency(apartment.maintenanceFee)}</span>
                </div>
                <div className="flex justify-between py-2 pt-2 border-t-2 border-gray-300">
                  <span className="text-sm font-semibold text-gray-900">Total Contract Value</span>
                  <span className="text-sm font-bold text-gray-900">{formatCurrency(apartment.totalValue)}</span>
                </div>
              </div>
            </Card>

            <Button 
              fullWidth 
              variant="secondary"
              icon={<FileText className="w-5 h-5" />}
            >
              View Full Contract (Kyta)
            </Button>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="space-y-4">
            {/* Overdue Warning Banner */}
            {hasOverdue && (
              <Card padding="md" className="bg-red-50 border-2 border-red-200">
                <div className="flex items-start gap-3 mb-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-red-900 mb-1">Overdue Payments</h4>
                    <p className="text-sm text-red-800 mb-3">
                      You have {overduePayments.length} overdue payment{overduePayments.length > 1 ? 's' : ''}. Please contact Accounting: {accountingPhone}
                    </p>
                  </div>
                </div>
                <Button
                  fullWidth
                  variant="danger"
                  icon={<Phone className="w-4 h-4" />}
                  onClick={handleCallAccounting}
                >
                  Call Accounting
                </Button>
              </Card>
            )}

            <Card padding="md" className="bg-blue-50 border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-800 mb-1">Payment Progress</p>
                  <p className="text-2xl font-bold text-blue-900">{apartment.paymentProgress}%</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-blue-800 mb-1">Outstanding</p>
                  <p className="text-lg font-bold text-blue-900">
                    {formatCurrency(apartment.totalValue * (100 - apartment.paymentProgress) / 100)}
                  </p>
                </div>
              </div>
            </Card>

            {mockPaymentSchedule.map((payment) => (
              <Card 
                key={payment.id} 
                padding="md"
                onClick={() => setSelectedPayment(payment)}
                className="cursor-pointer hover:shadow-lg transition-shadow active:scale-[0.98]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      payment.status === 'paid' ? 'bg-green-100' :
                      payment.status === 'overdue' ? 'bg-red-100' :
                      'bg-amber-100'
                    }`}>
                      <CreditCard className={`w-5 h-5 ${
                        payment.status === 'paid' ? 'text-green-600' :
                        payment.status === 'overdue' ? 'text-red-600' :
                        'text-amber-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{payment.installmentName}</h4>
                      <p className={`text-sm mb-2 ${
                        payment.status === 'overdue' ? 'text-red-600 font-medium' : 'text-gray-600'
                      }`}>
                        Due: {formatDate(payment.dueDate)}
                      </p>
                      <p className={`font-bold ${
                        payment.status === 'overdue' ? 'text-red-600' : 'text-gray-900'
                      }`}>
                        {formatCurrency(payment.amount)}
                      </p>
                    </div>
                  </div>
                  <Badge 
                    variant={
                      payment.status === 'paid' ? 'success' :
                      payment.status === 'overdue' ? 'danger' :
                      'warning'
                    }
                  >
                    {payment.status.toUpperCase()}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'statements' && (
          <div className="space-y-4">
            {mockPaymentStatements.map((statement) => (
              <Card key={statement.id} padding="md">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Receipt className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">Payment Received</h4>
                      <p className="text-sm text-gray-600 mb-1">{formatDate(statement.date)}</p>
                      <p className="text-xs text-gray-500">Ref: {statement.reference}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">{formatCurrency(statement.amount)}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Payment Detail Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl">
              <h3 className="text-xl font-bold text-gray-900">Payment Details</h3>
              <button
                onClick={() => setSelectedPayment(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-6 py-6 space-y-6">
              {/* Status Badge */}
              <div className="flex justify-center">
                <Badge 
                  variant={
                    selectedPayment.status === 'paid' ? 'success' :
                    selectedPayment.status === 'overdue' ? 'danger' :
                    'warning'
                  }
                  size="lg"
                >
                  {selectedPayment.status.toUpperCase()}
                </Badge>
              </div>

              {/* Payment Info */}
              <Card padding="md" className="bg-gray-50">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Installment</p>
                    <p className="text-lg font-bold text-gray-900">{selectedPayment.installmentName}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Due Date</p>
                      <p className={`text-sm font-semibold ${
                        selectedPayment.status === 'overdue' ? 'text-red-600' : 'text-gray-900'
                      }`}>
                        {formatDate(selectedPayment.dueDate)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Amount</p>
                      <p className={`text-sm font-bold ${
                        selectedPayment.status === 'overdue' ? 'text-red-600' : 'text-gray-900'
                      }`}>
                        {formatCurrency(selectedPayment.amount)}
                      </p>
                    </div>
                  </div>

                  {selectedPayment.status !== 'paid' && (
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-500 mb-1">Outstanding Amount</p>
                      <p className={`text-2xl font-bold ${
                        selectedPayment.status === 'overdue' ? 'text-red-600' : 'text-amber-600'
                      }`}>
                        {formatCurrency(getOutstanding(selectedPayment))}
                      </p>
                    </div>
                  )}
                </div>
              </Card>

              {/* Overdue Alert */}
              {selectedPayment.status === 'overdue' && (
                <Card padding="md" className="bg-red-50 border-2 border-red-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-red-900 mb-1">Payment Overdue</h4>
                      <p className="text-sm text-red-800">
                        This payment is past due. Please contact our Accounting team immediately to avoid penalties.
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              {/* Accounting Contact */}
              <Card padding="md" className="bg-blue-50 border-blue-200">
                <div className="flex items-start gap-3 mb-4">
                  <Phone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-blue-900 mb-1">Accounting Department</h4>
                    <p className="text-sm text-blue-800 mb-1">{accountingPhone}</p>
                    <p className="text-xs text-blue-700">{accountingEmail}</p>
                  </div>
                </div>
                <Button
                  fullWidth
                  variant="primary"
                  icon={<Phone className="w-4 h-4" />}
                  onClick={handleCallAccounting}
                >
                  Call Accounting Now
                </Button>
              </Card>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 rounded-b-3xl">
              <Button
                fullWidth
                variant="secondary"
                onClick={() => setSelectedPayment(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}