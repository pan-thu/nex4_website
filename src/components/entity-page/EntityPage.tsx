import { PageHeader } from '@/components/common/PageHeader';
import type { EntityPageData } from '@/types';
import { EntityCapabilities } from './EntityCapabilities';
import { EntityIntro } from './EntityIntro';
import { EntityLocation } from './EntityLocation';

interface Props {
  data: EntityPageData;
}

export const EntityPage = ({ data }: Props) => {
  return (
    <>
      <PageHeader title={data.title} />
      <EntityIntro data={data} />
      <EntityCapabilities capabilities={data.capabilities} />
      <EntityLocation office={data.office} />
    </>
  );
};
