import { Toggle } from 'rsuite';
import 'rsuite/Toggle/styles/index.css';
import { Button } from "./Button"

export const Card = ({ logo, name, description, isActive, extensions, setExtensions }) => {

  const onToggle = () => {
    //console.log(name)
    const currentExtension = extensions.filter(extension => extension.name === name)[0]; 
    
    const updateExtension = {...currentExtension, isActive: !currentExtension.isActive};
    
    const newExtensions = extensions.map(extension => {
      if(extension.name === name){
        extension = {...updateExtension}
      }
      return extension;
    })

    setExtensions(newExtensions);

  }

  const onRemove = () => {
    const filteredExtensions = extensions.filter(extension => extension.name !== name);
    setExtensions(filteredExtensions);
  }

  return (
    <div className='p-4 rounded-lg shadow-sm bg-Neutral-0 dark:bg-Neutral-800 '>

      <div className='flex items-start gap-4 mb-10'>
        <img src={logo} alt={name} />
        <div>
          <h2 className='text-[1.25rem] font-bold mb-2 dark:text-Neutral-0'>{name}</h2>
          <p className='text-Neutral-600 text-[.9375rem] dark:text-Neutral-300'>{description}</p>
        </div>
      </div>
      <div className='flex items-center justify-between'>
        <Button handleClick={onRemove} textSmall>Remove</Button>
        <Toggle onClick={onToggle} checked={isActive} color='red'/>
      </div>
    </div>
  )
}

