export function load({ params }) {
  const projects = {
    "instagram-clone": {
      title: "Instagram Clone",
      description: "A social media app where users can post, like and interact with content."
    },
    "guido-delivery": {
      title: "Guido Delivery App",
      description: "A food delivery system with login, ordering and admin features."
    },
    "kanban": {
      title: "Kanban Board",
      description: "A task management tool using drag and drop to organize work."
    },
    "learn-svg": {
      title: "Learn SVG",
      description: "An interactive project to understand and work with SVG graphics."
    },
    "dice": {
      title: "Shake the Dice",
      description: "A simple interactive dice game using JavaScript logic."
    },
    "moodboard-guido": {
      title: "Moodboard Guido",
      description: "A visual design concept showing the style of the Guido project."
    },
    "flower-moodboard": {
      title: "Flower Shop Moodboard",
      description: "A creative branding idea for a flower shop."
    },
    "logo": {
      title: "Guido Logo",
      description: "A logo design representing the identity of the Guido brand."
    }
  };

  return {
    project: projects[params.slug]
  };
}