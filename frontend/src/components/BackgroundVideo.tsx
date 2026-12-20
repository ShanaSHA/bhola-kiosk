
import {useCallback,useEffect,useRef,useState} from 'react';

type Props={
  src:string;
  type:string;
  poster:string;
  className:string;
  playLabel:string;
  loop?:boolean;
  onEnded?:()=>void;
};

export default function BackgroundVideo({
  src,
  type,
  poster,
  className,
  playLabel,
  loop=false,
  onEnded
}:Props){

  const ref=useRef<HTMLVideoElement>(null);
  const [blocked,setBlocked]=useState(false);
  const [failed,setFailed]=useState(false);

  const tryPlay=useCallback(()=>{
    const v=ref.current;
    if(!v)return;

    v.muted=true;
    v.defaultMuted=true;

    v.setAttribute('muted','');
    v.setAttribute('playsinline','');
    v.setAttribute('webkit-playsinline','');

    const p=v.play();

    if(p&&typeof p.then==='function'){
      p.then(()=>{
        setBlocked(false);
      }).catch((e:unknown)=>{
        if((e as {name?:string})?.name!=='AbortError'){
          setBlocked(true);
        }
      });
    }
  },[]);

  // Start video when component mounts or source changes
  useEffect(()=>{
    const v=ref.current;
    if(!v)return;

    v.loop=loop;
    v.currentTime=0;

    tryPlay();

    return()=>{
      v.pause();
    };
  },[src,loop,tryPlay]);

  // Resume when returning to the browser tab
  useEffect(()=>{
    const onVisible=()=>{
      const v=ref.current;

      if(!document.hidden&&v&&v.paused){
        tryPlay();
      }
    };

    document.addEventListener('visibilitychange',onVisible);

    return()=>{
      document.removeEventListener('visibilitychange',onVisible);
    };
  },[tryPlay]);

  // Retry autoplay after user interaction
  useEffect(()=>{
    if(!blocked)return;

    const retry=()=>{
      tryPlay();
    };

    window.addEventListener('touchend',retry,{once:true});
    window.addEventListener('click',retry,{once:true});

    return()=>{
      window.removeEventListener('touchend',retry);
      window.removeEventListener('click',retry);
    };
  },[blocked,tryPlay]);

  return (
    <>
      <video
        ref={ref}
        className={className}
        autoPlay
        muted
        loop={loop}
        playsInline
        preload="auto"
        poster={poster}
        onPlaying={()=>setBlocked(false)}
        onError={()=>setFailed(true)}
        onEnded={onEnded}
      >
        <source src={src} type={type}/>
      </video>

      {blocked&&!failed&&(
        <button
          type="button"
          className="video-play-fallback"
          aria-label={playLabel}
          onClick={e=>{
            e.stopPropagation();
            tryPlay();
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M8 5v14l11-7z"/>
          </svg>
        </button>
      )}
    </>
  );
}
