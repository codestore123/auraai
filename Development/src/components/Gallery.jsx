import React from 'react';
import DomeGallery from './DomeGallery';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'Web Development Project'
  },
  {
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'E-commerce Solution'
  },
  {
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'Data Analytics Dashboard'
  },
  {
    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'Mobile App Development'
  },
  {
    src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'UI/UX Design'
  },
  {
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'Cloud Infrastructure'
  }
];

export default function Gallery() {
  return (
    <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/5 via-background to-secondary/10 border border-primary/20">
      <DomeGallery
        images={galleryImages}
        fit={0.7}
        minRadius={300}
        maxRadius={500}
        segments={20}
        grayscale={false}
        imageBorderRadius="12px"
        openedImageBorderRadius="16px"
        openedImageWidth="350px"
        openedImageHeight="450px"
      />
    </div>
  );
}
