
import { Deal, DealQuality } from './types';

export const CATEGORIES = [
  'الكل',
  'أزياء',
  'إلكترونيات',
  'منزل وأثاث',
  'جمال وعناية',
  'مطاعم',
  'رياضة'
];

export const MOCK_DEALS: Deal[] = [
  {
    id: '1',
    title: 'حذاء جري نايك - الإصدار الأحدث',
    merchantName: 'متجر الخطوات',
    merchantVerified: true,
    originalPrice: 550,
    discountedPrice: 320,
    category: 'أزياء',
    quality: DealQuality.WORTH_IT,
    qualityScore: 92,
    expiresAt: '2024-12-31',
    imageUrl: 'https://picsum.photos/seed/shoes/400/300',
    interestCount: 142,
    description: 'خصم حقيقي بنسبة 42%، السعر الأقل في السوق حالياً مقارنة بالمنافسين.'
  },
  {
    id: '2',
    title: 'طقم جلوس مخملي - 3 قطع',
    merchantName: 'إيوان للأثاث',
    merchantVerified: true,
    originalPrice: 4200,
    discountedPrice: 3800,
    category: 'منزل وأثاث',
    quality: DealQuality.AVERAGE,
    qualityScore: 65,
    expiresAt: '2024-11-15',
    imageUrl: 'https://picsum.photos/seed/sofa/400/300',
    interestCount: 28,
    description: 'خصم بسيط، جودة المنتج عالية ولكن السعر يقارب متوسط السوق.'
  },
  {
    id: '3',
    title: 'سماعات بلوتوث لاسلكية',
    merchantName: 'تكنو زون',
    merchantVerified: false,
    originalPrice: 200,
    discountedPrice: 185,
    category: 'إلكترونيات',
    quality: DealQuality.WEAK,
    qualityScore: 35,
    expiresAt: '2024-10-20',
    imageUrl: 'https://picsum.photos/seed/tech/400/300',
    interestCount: 5,
    description: 'الخصم غير مؤثر، تم رصد أسعار مشابهة في متاجر أخرى بدون عروض.'
  },
  {
    id: '4',
    title: 'ساعة ذكية الإصدار 7',
    merchantName: 'تكنو زون',
    merchantVerified: true,
    originalPrice: 1200,
    discountedPrice: 850,
    category: 'إلكترونيات',
    quality: DealQuality.WORTH_IT,
    qualityScore: 88,
    expiresAt: '2024-12-01',
    imageUrl: 'https://picsum.photos/seed/watch/400/300',
    interestCount: 89,
    description: 'عرض قوي ومنافس جداً، يتضمن ضماناً ممتداً.'
  }
];
