import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { View } from 'react-native';

import { useLeaveWarning } from '../hooks/useLeaveWarning';
import { useSaveListing } from '../hooks/useListing';
import { confirm } from '../lib/confirm';
import { fieldErrorsOf } from '../lib/errors';
import { needsApproval } from '../lib/listing';
import { addAreas, AreasField } from './AreasField';
import { Button } from './Button';
import { Field } from './Field';
import { FormScreen } from './FormScreen';
import { ErrorNotice, Notice } from './Notice';
import { DaysPicker, ShiftsPicker } from './SchedulePicker';

const FIELDS = ['name', 'phone', 'address', 'postcode', 'areas', 'availableDays', 'timeSlots'];
const pickFields = (listing) => Object.fromEntries([...FIELDS, 'isAvailable'].map((field) => [field, listing[field]]));

const askToSendAgain = () => confirm({
  title: 'Send for approval again?',
  message: 'You changed your name, phone number, address or postcode. Your listing is hidden from search until we approve it.',
  action: 'Save and send',
});

/** Tells where a field is on the page, so that the form can scroll to it. */
function Place({ name, onPlace, children }) {
  return <View onLayout={({ nativeEvent }) => onPlace(name, nativeEvent.layout.y)}>{children}</View>;
}

/** listing is null for a new one. */
export function ListingForm({ listing, initial }) {
  const [values, setValues] = useState(() => pickFields(initial));
  const [areaText, setAreaText] = useState('');
  const [corrected, setCorrected] = useState({}); // fields edited since the last try: their old error is gone
  const scroll = useRef(null);
  const positions = useRef({});
  const phone = useRef(null);
  const address = useRef(null);
  const postcode = useRef(null);
  const save = useSaveListing();
  const errors = { ...fieldErrorsOf(save.error), ...corrected };
  const { markChanged, markSaved } = useLeaveWarning();

  const change = (field, value) => {
    markChanged();
    setCorrected((current) => ({ ...current, [field]: undefined }));
    setValues((current) => ({ ...current, [field]: value }));
  };
  const field = (name) => ({ value: values[name], onChangeText: (text) => change(name, text), error: errors[name] });
  const choice = (name) => ({ selected: values[name], onChange: (chosen) => change(name, chosen), error: errors[name] });
  const remember = (name, y) => { positions.current[name] = y; };

  const showFirstError = (error) => {
    const wrong = fieldErrorsOf(error);
    const first = FIELDS.find((name) => wrong[name]);
    if (first) scroll.current?.scrollTo({ y: positions.current[first] - 12, animated: true });
  };

  const submit = async () => {
    const edited = { ...values, areas: addAreas(values.areas, areaText) };
    if (listing?.status === 'approved' && needsApproval(listing, edited) && !(await askToSendAgain())) return;
    setCorrected({});
    save.mutate(edited, {
      onSuccess: () => {
        markSaved();
        router.back();
      },
      onError: showFirstError,
    });
  };

  return (
    <FormScreen scrollRef={scroll}>
      <Notice>
        {listing
          ? 'If you change your name, phone number, address or postcode, we need to approve your listing again. Other changes are saved without a new approval.'
          : 'We check every new listing before it appears in search.'}
      </Notice>
      <Place name="name" onPlace={remember}>
        <Field
          label="Name"
          icon="user"
          {...field('name')}
          autoComplete="name"
          textContentType="name"
          autoCapitalize="words"
          maxLength={100}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => phone.current?.focus()}
        />
      </Place>
      <Place name="phone" onPlace={remember}>
        <Field
          ref={phone}
          label="Phone"
          icon="phone"
          hint="People who find you call this number."
          {...field('phone')}
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
          maxLength={30}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => address.current?.focus()}
        />
      </Place>
      <Place name="address" onPlace={remember}>
        <Field
          ref={address}
          label="Street address"
          icon="home"
          hint="Not shown in search."
          {...field('address')}
          autoComplete="street-address"
          textContentType="fullStreetAddress"
          autoCapitalize="words"
          maxLength={255}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => postcode.current?.focus()}
        />
      </Place>
      <Place name="postcode" onPlace={remember}>
        <Field
          ref={postcode}
          label="Postcode"
          icon="map-pin"
          hint="We measure distances from here. Search shows only the first half."
          {...field('postcode')}
          autoComplete="postal-code"
          textContentType="postalCode"
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={10}
          returnKeyType="done"
        />
      </Place>
      <Place name="areas" onPlace={remember}>
        <AreasField
          areas={values.areas}
          text={areaText}
          error={errors.areas}
          onChangeAreas={(areas) => change('areas', areas)}
          onChangeText={(text) => { markChanged(); setAreaText(text); }}
        />
      </Place>
      <Place name="availableDays" onPlace={remember}>
        <DaysPicker {...choice('availableDays')} />
      </Place>
      <Place name="timeSlots" onPlace={remember}>
        <ShiftsPicker {...choice('timeSlots')} />
      </Place>
      <ErrorNotice error={save.error} />
      <Button title={listing ? 'Save changes' : 'Send for approval'} onPress={submit} busy={save.isPending} />
    </FormScreen>
  );
}
