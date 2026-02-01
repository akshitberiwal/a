import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export type ModalType = 'PAYMENT' | 'PRIVACY' | 'TERMS' | 'REFUND' | 'ABOUT' | 'CONTACT' | null;