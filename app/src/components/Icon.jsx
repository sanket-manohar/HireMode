import * as Icons from 'lucide-react';
export default function Icon({ name, size = 16, ...rest }) {
  const C = Icons[name] || Icons.Circle;
  return <C size={size} strokeWidth={2.2} {...rest} />;
}
