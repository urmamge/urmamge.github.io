import { SimpleGrid } from '@mantine/core';
import { mount } from './render';
import appClasses from './App.module.css';
import KofiButton from './KofiButton';
import ProjectCard from './ProjectCard';
import { projectsOfKind } from './projects';
import Subpage from './Subpage';

/** matthewhearst.com/apps */
mount(
  <Subpage
    back={{ href: '/portfolio/', label: 'Back to portfolio' }}
    action={<KofiButton />}
    eyebrow="apps"
    title="Apps"
    intro="Apps I've made"
  >
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" className={appClasses.projectGrid}>
      {projectsOfKind('app').map((project) => (
        <ProjectCard key={project.name} project={project} order={2} />
      ))}
    </SimpleGrid>
  </Subpage>,
);
