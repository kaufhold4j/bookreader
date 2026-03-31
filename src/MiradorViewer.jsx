import React, { useEffect, useRef } from 'react';
import mirador from 'mirador';

const MiradorViewer = ({ manifests }) => {
  const containerRef = useRef(null);
  const miradorInstance = useRef(null);

  useEffect(() => {
    // Basic Mirador config
    const config = {
      id: 'mirador-container',
      windows: manifests.map(manifest => ({
        manifestId: manifest,
      })),
    };

    // Mirador doesn't have a formal unmount method in its public API easily available.
    // However, it creates a new React instance. Re-initializing it on every change
    // is how it's often used, but we'll try to at least clear the container.
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }

    miradorInstance.current = mirador.viewer(config);

    // No formal cleanup for Mirador 4.0.0 is available.
    // Re-initialization replaces the previous content.
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [manifests]);

  return (
    <div
      id="mirador-container"
      ref={containerRef}
      style={{ position: 'relative', width: '100%', height: '100%' }}
    />
  );
};

export default MiradorViewer;
