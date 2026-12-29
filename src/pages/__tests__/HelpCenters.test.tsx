import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import HelpCenters from '../HelpCenters';

function renderHelpCenters() {
  return render(
    <MemoryRouter>
      <HelpCenters />
    </MemoryRouter>
  );
}

describe('HelpCenters page', () => {
  it('shows the Rome CeIS center when filtering Lazio and Roma', () => {
    renderHelpCenters();

    fireEvent.change(screen.getByLabelText('Regione'), { target: { value: 'LAZIO' } });
    fireEvent.change(screen.getByLabelText('Comune'), { target: { value: 'ROMA' } });

    expect(
      screen.getByText('CeIS - Centro Italiano di Solidarietà don Mario Picchi')
    ).toBeInTheDocument();
    expect(screen.getByText('Sede Centrale Paolo VI')).toBeInTheDocument();
    expect(screen.getByText('06 54195213')).toBeInTheDocument();
    expect(screen.getByText('ceis@ceis.it')).toBeInTheDocument();
    expect(screen.getByText('accoglienza@ceis.it')).toBeInTheDocument();
    expect(screen.getByText('ceisroma.it')).toBeInTheDocument();
    expect(
      screen.getByText('Via Attilio Ambrosini, 129, 00147 ROMA (ROMA)')
    ).toBeInTheDocument();
  });
});
