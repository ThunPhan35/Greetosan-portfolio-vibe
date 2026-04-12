// Simple interactions for Tri Tôn landing page

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for navigation
  const navCards = document.querySelectorAll('.nav-card');
  
  navCards.forEach(card => {
    card.addEventListener('click', () => {
      const text = card.textContent.trim();
      
      // Map card titles to section IDs
      const sectionMap = {
        'Vùng Đất & Con Người': 'land-people',
        'Bản Đồ Điểm Đến': 'destinations',
        'Ẩm Thực': 'cuisine',
        'Văn Hóa': 'culture',
        'Cẩm Nang': 'guide',
        'Thương Hiệu': 'brand'
      };
      
      // For now, just provide visual feedback
      console.log('Clicked:', text);
    });
  });

  // CTA button interaction
  const ctaButton = document.querySelector('.btn-primary');
  if (ctaButton) {
    ctaButton.addEventListener('click', () => {
      // Scroll to first content section
      const firstSection = document.querySelector('.intro-section');
      if (firstSection) {
        firstSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Destination cards interaction
  const destinationCards = document.querySelectorAll('.destination-card');
  destinationCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('h3').textContent;
      console.log('Viewing destination:', title);
    });
  });
});
