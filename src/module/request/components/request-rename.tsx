import React from 'react'
import { useRequesPlaygroundStore } from '../store/useRequestStore';
import { toast } from 'sonner';
import Modal from '@/components/ui/model';
import { Input } from '@/components/ui/input';

type Props = {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  tabId: string | null;
}

const AddNameModal : React.FC<Props> = (
    {
    isModalOpen , 
    setIsModalOpen , 
    tabId
    }
) => {

    const { updateTab , tabs , markUnsaved } = useRequesPlaygroundStore();
    const tab = tabs.find(t => t.id === tabId);

    const [name, setName] = React.useState<string>(tab?.title || '');


    React.useEffect(() => {

        if(tab){
            setName(tab.title);
        }

    } , [tabId]);

    const handleSubmit = async () => {
        if(!name.trim() ) return;

        try {

            updateTab(tabId!, { title: name.trim() });
            markUnsaved(tabId! , true);
            setIsModalOpen(false);
            toast.success('Tab renamed successfully');
        } catch (error) {
            toast.error('Failed to rename the tab');
            console.log(error)
        }
    };

  return (
   <Modal
   title='Rename Request'
   description="Give a new name to your request tab."
   isOpen={isModalOpen}
   onClose={() => setIsModalOpen(false)}
    onSubmit={handleSubmit}
    submitText='Save'
    submitVariant='default'
   >
    <div className='flex flex-col gap-4'>
        <div>
            <Input
                className='w-full p-2 border rounded bg-zinc-900 text-white'
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter request name"
            />
        </div>
    </div>
   </Modal>
  )
}

export default AddNameModal 
