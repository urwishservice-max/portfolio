export function StoryHud({
  subRef,
  tcRef,
  tapeRef,
  barRef,
  isPlaying,
  onToggleAutoplay,
  autoplayBtnRef,
}) {
  return (
    <>
      <div id="sub" aria-live="polite" ref={subRef} />
      <button
        id="autoplay"
        ref={autoplayBtnRef}
        onClick={onToggleAutoplay}
      >
        {isPlaying ? '❚❚ Pause' : '▶ Play the story'}
      </button>
      <i className="bars" style={{ top: 0, transformOrigin: 'top' }} />
      <i className="bars" style={{ bottom: 0, transformOrigin: 'bottom' }} />
      <div className="tape" aria-hidden="true" ref={tapeRef} />
      <div id="tc" aria-hidden="true" ref={tcRef} />
      <div id="bar" ref={barRef} />
    </>
  );
}
