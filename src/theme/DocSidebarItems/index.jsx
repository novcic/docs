import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';

function Section({item,path,depth,activePath,onItemClick}){
  const key=path+'/'+item.label;
  const contains=entry=>entry.href?.replace(/\/$/,"")===activePath?.replace(/\/$/,"")||entry.items?.some(contains);
  const active=contains(item);
  const [expanded,setExpanded]=useState(Boolean(active));
  useEffect(()=>{
    // Visiting another article must not collapse a section the reader was using.
    if(active)setExpanded(true);
    try{
      if(active)sessionStorage.setItem(key,'open');
      else if(sessionStorage.getItem(key)==='open')setExpanded(true);
    }catch{/* Keep local expansion state when browser storage is disabled. */}
  },[active,key]);
  if(item.type==='category'){
    return <li className="menu__list-item">
      <button className="doc-section" aria-expanded={expanded} onClick={()=>{
        setExpanded(!expanded);
        try{sessionStorage.setItem(key,expanded?'closed':'open');}catch{}
      }}><span>{item.label}</span><span aria-hidden="true">{expanded?'−':'+'}</span></button>
      <ul hidden={!expanded} className="doc-children">
        {item.href&&<li><Link className="menu__link" to={item.href} onClick={()=>onItemClick?.(item)}>Overview</Link></li>}
        {item.items.map(child=><Section key={child.href||child.label} item={child} path={key} depth={depth+1} activePath={activePath} onItemClick={onItemClick}/>)}
      </ul>
    </li>;
  }
  return <li className="menu__list-item"><Link to={item.href} className={'menu__link'+(active?' menu__link--active':'')} aria-current={active?'page':undefined} onClick={()=>onItemClick?.(item)}>{item.label}</Link></li>;
}
export default function DocSidebarItems({items,activePath,onItemClick}){
  return items.map(item=><Section key={item.href||item.label} item={item} path="novcic-docs" depth={0} activePath={activePath} onItemClick={onItemClick}/>);
}
