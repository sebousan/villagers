import './menu';
import './video';

// Reel of the hero: plays while its modal is open
const modalElement = document.getElementById('modalVideo');
if (modalElement) {
  const videoModalElement = modalElement.getElementsByTagName('video')[0];
  modalElement.addEventListener('hide.bs.modal', () => {
    videoModalElement.pause();
  });
  modalElement.addEventListener('shown.bs.modal', () => {
    videoModalElement.play();
  });
}
