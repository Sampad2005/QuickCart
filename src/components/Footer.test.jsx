import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer', () => {
  it('renders the desktop footer', () => {
    render(<Footer />);
    const desktopFooter = screen.getByText('QuickCart');
    expect(desktopFooter).toBeInTheDocument();
  });

  it('renders the mobile footer', () => {
    render(<Footer />);
    const mobileFooter = screen.getByText('Home');
    expect(mobileFooter).toBeInTheDocument();
  });
});
