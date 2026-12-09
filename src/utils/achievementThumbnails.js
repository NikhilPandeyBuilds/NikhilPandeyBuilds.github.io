/**
 * Resolves the authentic thumbnail representation for any hackathon, competition,
 * pitchathon, or summit achievement entry.
 * Priority:
 * 1. Linked project with exported slide/MVP imagery -> project image
 * 2. Linked project without slide images (placeholder spec) -> architecture blueprint placeholder
 * 3. No linked project + verified certificate -> crisp uncropped certificate preview
 */
export function getAchievementThumbnail(entry, projects = [], certifications = []) {
  const linkedProject = entry.projectId
    ? projects.find((p) => p.id === entry.projectId) || null
    : null;

  const linkedCert = entry.certId
    ? certifications.find((c) => c.id === entry.certId) || null
    : null;

  if (linkedProject) {
    const firstSlideImg = linkedProject.thumbnail || linkedProject.presentation?.slides?.[0]?.image;
    if (firstSlideImg) {
      return {
        kind: 'project-image',
        src: firstSlideImg,
        alt: `${linkedProject.title} presentation preview`,
        caption: `Project Preview · ${linkedProject.title}`,
        linkedProject,
        linkedCert,
      };
    }

    return {
      kind: 'architecture-placeholder',
      caption: `Architecture Spec · ${linkedProject.title}`,
      linkedProject,
      linkedCert,
    };
  }

  if (linkedCert) {
    const certSrc = linkedCert.preview || (linkedCert.fileType === 'image' ? linkedCert.file : null);
    if (certSrc) {
      return {
        kind: 'cert-preview',
        src: certSrc,
        alt: `Verified certificate preview for ${entry.name}`,
        caption: `Credential Preview · ${linkedCert.credentialType}`,
        linkedProject: null,
        linkedCert,
      };
    }
  }

  return null;
}
