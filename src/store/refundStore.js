import { create } from 'zustand';

const useRefundStore = create((set, get) => ({
  returns: [],
  refunds: [],
  rmaRequests: [], // Return Merchandise Authorization
  returnPolicies: {
    returnWindow: 30, // days
    refundProcessing: '5-7 business days',
    autoApprovalLimit: 500 // Auto-approve refunds under $500
  },

  // Create return request
  createReturnRequest: (orderId, reason, items) =>
    set((state) => ({
      returns: [
        {
          id: `RMA${Date.now()}`,
          orderId,
          reason,
          items,
          status: 'pending',
          createdAt: new Date(),
          rmaNumber: `RMA-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
        },
        ...state.returns
      ]
    })),

  // Approve return
  approveReturn: (rmaId) =>
    set((state) => ({
      returns: state.returns.map(r =>
        r.id === rmaId ? { ...r, status: 'approved', approvedAt: new Date() } : r
      )
    })),

  // Reject return
  rejectReturn: (rmaId, reason) =>
    set((state) => ({
      returns: state.returns.map(r =>
        r.id === rmaId ? { ...r, status: 'rejected', rejectionReason: reason } : r
      )
    })),

  // Process refund
  processRefund: (rmaId, amount) =>
    set((state) => ({
      refunds: [
        {
          id: `REF${Date.now()}`,
          rmaId,
          amount,
          status: 'processing',
          createdAt: new Date(),
          expectedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        },
        ...state.refunds
      ]
    })),

  // Get return history
  getReturnHistory: (userId) =>
    get().returns.filter(r => r.userId === userId),

  // Get refund status
  getRefundStatus: (refundId) =>
    get().refunds.find(r => r.id === refundId)
}));

export default useRefundStore;
