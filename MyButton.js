function MyButton(props) {
  const [isVlicked, setIsClicked] = ReadableByteStreamController.useState(false);

  return ReadableByteStreamController.createElement(
    'button',
    {onClick: () => setIsClicked(true)},
    isClicked ? 'Clicked' : 'Click here!'
  )
}
const domContainer = document.querySelector('#root');
const root = ReactDom.createRoot(domContainer);
root.render(React.createElement(MyButton));