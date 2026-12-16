export const businessConfig = {
  brandName: 'MehandiMantra', phoneNumber: '+918077496244', whatsappNumber: '918077496244',
  email: 'Mehandimantraofficial@gmail.com', workEmail: 'Mehandimantra@outlook.com',
  websiteDomain: '', businessAddress: '', city: 'Moradabad',
  state: 'Uttar Pradesh', country: 'India', currency: 'INR',
  serviceLocations: ['Moradabad', 'Bijnor', 'Seohara', 'Dhampur', 'Noorpur', 'Nagina'],
  teamMembers: ['Himani', 'Sakshi', 'Palak', 'Anshika'],
  googleMapsLink: '', googleReviewLink: ''
};

const configured = (value) => Boolean(value && !/X{3,}|example\.com/i.test(value));
export const isPhoneConfigured = () => configured(businessConfig.phoneNumber);
export const isWhatsappConfigured = () => configured(businessConfig.whatsappNumber);
export const isEmailConfigured = () => configured(businessConfig.email);
export const isWorkEmailConfigured = () => configured(businessConfig.workEmail);
export const whatsappUrl = (message) => isWhatsappConfigured() ? `https://wa.me/${businessConfig.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}` : null;
export const bookingMessage = (service = 'a mehendi visit') => `Hi MehandiMantra! I am interested in ${service}. Please share pricing, availability and booking details.`;
export const locationMessage = (location) => `Hi MehandiMantra! I am looking for mehendi services in ${location}. Please let me know your availability.`;
export const telUrl = () => isPhoneConfigured() ? `tel:${businessConfig.phoneNumber.replace(/\s/g, '')}` : null;
export const emailUrl = () => isEmailConfigured() ? `mailto:${businessConfig.email}` : null;
export const workEmailUrl = () => isWorkEmailConfigured() ? `mailto:${businessConfig.workEmail}` : null;
export const canonicalUrl = (path = '/') => businessConfig.websiteDomain ? `${businessConfig.websiteDomain.replace(/\/$/, '')}${path}` : path;
