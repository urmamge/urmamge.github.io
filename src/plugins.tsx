import { SimpleGrid } from '@mantine/core';
import { mount } from './render';
import KofiButton from './KofiButton';
import ProjectCard from './ProjectCard';
import { projectsOfKind } from './projects';
import Subpage from './Subpage';

/** matthewhearst.com/plugins */
mount(
  <Subpage
    back={{ href: '/portfolio/', label: 'Back to portfolio' }}
    action={<KofiButton />}
    eyebrow="plugins"
    title="Plugins"
    intro="Plugins I've made"
  >
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
      {projectsOfKind('plugin').map((project) => (
        <ProjectCard key={project.name} project={project} order={2} />
      ))}
    </SimpleGrid>
  </Subpage>,
);
